"use client";

import { useEffect, useState } from "react";
import { createBrowserClient } from "@supabase/ssr";

interface StaffMember {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  is_active: boolean;
}

export default function OsoblјePage() {
  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  const [staff, setStaff] = useState<StaffMember[]>([]);
  const [salonId, setSalonId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [error, setError] = useState("");

  useEffect(() => {
    fetchStaff();
  }, []);

  async function fetchStaff() {
    const { data: { user }, error: userError } = await supabase.auth.getUser();
    console.log("USER:", user, userError);
    if (!user) {
      setLoading(false);
      return;
    }

    const { data: salon, error: salonError } = await supabase
      .from("salons")
      .select("id")
      .eq("owner_id", user.id)
      .single();

    console.log("SALON:", salon, salonError);
    if (!salon) {
      setLoading(false);
      return;
    }

    setSalonId(salon.id);

    const { data, error: staffError } = await supabase
      .from("staff")
      .select("*")
      .eq("salon_id", salon.id)
      .order("created_at", { ascending: false });

    console.log("STAFF:", data, staffError);
    setStaff(data || []);
    setLoading(false);
  }

  async function handleAdd() {
    setError("");
    if (!form.name.trim()) return setError("Ime je obavezno");
    if (!salonId) return setError("Salon nije pronađen");

    const { error: err } = await supabase.from("staff").insert({
      salon_id: salonId,
      name: form.name,
      email: form.email || null,
      phone: form.phone || null,
    });

    if (err) return setError(err.message);
    setForm({ name: "", email: "", phone: "" });
    setShowModal(false);
    fetchStaff();
  }

  async function toggleActive(id: string, current: boolean) {
    await supabase.from("staff").update({ is_active: !current }).eq("id", id);
    fetchStaff();
  }

  if (loading) return <div className="p-6 text-white">Učitavanje...</div>;

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-white">Osoblje</h1>
        <button
          onClick={() => setShowModal(true)}
          className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg"
        >
          + Dodaj osoblje
        </button>
      </div>

      {staff.length === 0 ? (
        <div className="text-gray-400 text-center mt-20">
          Nema dodanog osoblja.
        </div>
      ) : (
        <div className="grid gap-4">
          {staff.map((member) => (
            <div
              key={member.id}
              className="bg-white/5 border border-white/10 rounded-xl p-4 flex items-center justify-between"
            >
              <div>
                <p className="text-white font-semibold">{member.name}</p>
                <p className="text-gray-400 text-sm">{member.email || "—"}</p>
                <p className="text-gray-400 text-sm">{member.phone || "—"}</p>
              </div>
              <button
                onClick={() => toggleActive(member.id, member.is_active)}
                className={`px-3 py-1 rounded-full text-sm font-medium ${
                  member.is_active
                    ? "bg-green-500/20 text-green-400"
                    : "bg-red-500/20 text-red-400"
                }`}
              >
                {member.is_active ? "Aktivan" : "Neaktivan"}
              </button>
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-[#1e1230] rounded-2xl p-6 w-full max-w-md">
            <h2 className="text-white text-xl font-bold mb-4">Dodaj osoblje</h2>

            <label className="text-gray-400 text-sm">Ime i prezime</label>
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full bg-white/10 text-white rounded-lg px-3 py-2 mt-1 mb-3"
              placeholder="Npr. Amir Hodžić"
            />

            <label className="text-gray-400 text-sm">Email (opciono)</label>
            <input
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full bg-white/10 text-white rounded-lg px-3 py-2 mt-1 mb-3"
              placeholder="amir@example.com"
            />

            <label className="text-gray-400 text-sm">Telefon (opciono)</label>
            <input
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full bg-white/10 text-white rounded-lg px-3 py-2 mt-1 mb-3"
              placeholder="+387 61 000 000"
            />

            {error && (
              <p className="bg-red-500/20 text-red-400 px-3 py-2 rounded-lg text-sm mb-3">
                {error}
              </p>
            )}

            <div className="flex gap-3 mt-2">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 bg-white/10 text-white py-2 rounded-lg"
              >
                Otkaži
              </button>
              <button
                onClick={handleAdd}
                className="flex-1 bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-lg"
              >
                Dodaj osoblje
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
