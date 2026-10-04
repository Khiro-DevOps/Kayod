import { createClient } from "@/lib/supabase/server";
import type { Employee, Profile as UserProfile } from "@/lib/types";
import NotificationPreferencesCard from "@/components/profile/NotificationPreferencesCard";

export default async function ProfilePage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return null;

  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single();
  const { data: employee } = await supabase.from("employees").select("*, departments(*)").eq("profile_id", user.id).single();

  const userInitials = `${profile?.first_name?.[0] ?? ""}${profile?.last_name?.[0] ?? ""}`.trim() || "U";

  return (
    <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in zoom-in-95 duration-500">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        
        {/* Left Column (Identity & Controls) */}
        <div className="md:col-span-4 space-y-8">
          {/* Avatar Hero Card */}
          <div className="bg-white border border-outline-variant rounded-[32px] p-8 text-center shadow-sm relative overflow-hidden group hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
            {/* Signature Geometric Stripe */}
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary to-secondary"></div>
            
            <div className="flex justify-center mb-6 relative">
              <div className="w-28 h-28 rounded-full bg-primary/5 flex items-center justify-center p-1.5 border-4 border-white shadow-xl group-hover:rotate-6 transition-transform">
                {profile?.avatar_url ? (
                  <img src={profile.avatar_url} alt="Avatar" className="w-full h-full rounded-full object-cover" />
                ) : (
                  <div className="w-full h-full rounded-full bg-primary flex items-center justify-center text-white font-bold text-4xl">
                    {userInitials}
                  </div>
                )}
              </div>
            </div>

            <h2 className="text-2xl font-bold text-primary mb-1">
              {profile?.first_name || profile?.last_name ? `${profile.first_name ?? ""} ${profile.last_name ?? ""}`.trim() : "Employee"}
            </h2>
            <p className="text-sm font-semibold text-on-surface-variant opacity-70 mb-6 uppercase tracking-[0.1em]">
              {employee?.job_title ?? "Team Member"}
            </p>
            
            <div className="flex flex-wrap justify-center gap-3">
              <span className="px-4 py-1.5 bg-surface-container text-primary font-bold text-[10px] tracking-widest rounded-full border border-primary/10 uppercase">
                {employee?.employee_number ?? "Not assigned"}
              </span>
              <span className="px-4 py-1.5 bg-emerald-100 text-emerald-800 font-bold text-[10px] tracking-widest rounded-full border border-emerald-200 uppercase">
                {employee?.employment_status ?? "ACTIVE"}
              </span>
            </div>
          </div>

          {/* Preferences Card */}
          <NotificationPreferencesCard
            initialEmail={profile?.email_notifications ?? true}
            initialPush={profile?.push_notifications ?? true}
          />
        </div>

        {/* Right Column (Core Data) */}
        <div className="md:col-span-8 space-y-8">
          
          {/* Employment Details */}
          <div className="bg-white border border-outline-variant rounded-[32px] p-10 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 bg-primary/10 rounded-2xl text-primary">
                <span className="material-symbols-outlined fill-1">business_center</span>
              </div>
              <h3 className="text-xl font-bold text-on-surface">Employment Details</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-10 gap-x-12">
              <div>
                <p className="text-[10px] font-bold text-on-surface-variant mb-2 tracking-widest uppercase">DEPARTMENT</p>
                <p className="text-base text-on-surface font-bold">{employee?.departments?.name ?? "Not assigned"}</p>
              </div>
              <div>
                <p className="text-[10px] font-bold text-on-surface-variant mb-2 tracking-widest uppercase">EMPLOYMENT TYPE</p>
                <p className="text-base text-on-surface font-bold">{employee?.employment_type ? employee.employment_type.replace('_', ' ') : "Not set"}</p>
              </div>
              <div>
                <p className="text-[10px] font-bold text-on-surface-variant mb-2 tracking-widest uppercase">START DATE</p>
                <p className="text-base text-on-surface font-bold">
                  {employee?.start_date ? new Date(employee.start_date).toLocaleDateString("en-PH", { month: "long", day: "numeric", year: "numeric" }) : "Not set"}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-bold text-on-surface-variant mb-2 tracking-widest uppercase">PAY FREQUENCY</p>
                <p className="text-base text-on-surface font-bold capitalize">{employee?.pay_frequency ? employee.pay_frequency.replace('_', ' ') : "Not set"}</p>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="bg-white border border-outline-variant rounded-[32px] p-10 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 bg-primary/10 rounded-2xl text-primary">
                <span className="material-symbols-outlined fill-1">contact_page</span>
              </div>
              <h3 className="text-xl font-bold text-on-surface">Contact Information</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-10 gap-x-12">
              <div>
                <p className="text-[10px] font-bold text-on-surface-variant mb-2 tracking-widest uppercase">WORK EMAIL</p>
                <p className="text-base text-primary font-bold">{profile?.email ?? user.email ?? "Not set"}</p>
              </div>
              <div>
                <p className="text-[10px] font-bold text-on-surface-variant mb-2 tracking-widest uppercase">MOBILE NUMBER</p>
                <p className="text-base text-on-surface font-bold">{profile?.phone || "Not set"}</p>
              </div>
              <div className="sm:col-span-2">
                <p className="text-[10px] font-bold text-on-surface-variant mb-2 tracking-widest uppercase">HOME ADDRESS</p>
                <p className="text-sm text-on-surface font-bold leading-relaxed">{profile?.address || "Not set"}</p>
              </div>
            </div>
          </div>

          {/* Government Statutory IDs */}
          <div className="bg-white border border-outline-variant rounded-[32px] p-10 shadow-sm">
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 bg-primary/10 rounded-2xl text-primary">
                <span className="material-symbols-outlined fill-1">gavel</span>
              </div>
              <h3 className="text-xl font-bold text-on-surface">Government Statutory IDs</h3>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { label: "SSS ID", value: employee?.sss_number || "Not set" },
                { label: "PHILHEALTH", value: employee?.philhealth_number || "Not set" },
                { label: "PAG-IBIG", value: employee?.pagibig_number || "Not set" },
                { label: "TIN (BIR)", value: employee?.tin_number || "Not set" },
              ].map((id) => (
                <div key={id.label} className="bg-surface-container-low/50 rounded-2xl p-5 border border-outline-variant/20 group hover:bg-primary/5 transition-all">
                  <p className="text-[9px] font-bold text-on-surface-variant mb-2 tracking-[0.15em] uppercase">{id.label}</p>
                  <p className={`font-mono text-[13px] font-bold ${id.value === "Not set" ? "text-text-tertiary font-sans text-xs italic font-normal" : "text-primary"}`}>
                    {id.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
