"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Input }  from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { validateEmail }    from "@/modules/auth/validations/emailValidation";
import { validatePassword } from "@/modules/auth/validations/passwordValidation";
import { setMockUser, findUserByEmail } from "@/lib/mockSession";

/* ── 4 cuentas demo — una por rol ─────────────────────────────────── */
const DEMO_ACCOUNTS = [
  { userId: "u-1", name: "Administrador Sistema", role: "admin",             email: "admin@socialscore.mx",  password: "Admin2025",  label: "Admin"    },
  { userId: "u-2", name: "Sofía Ramírez",          role: "community_manager", email: "sofia@socialscore.mx",  password: "Sofia2025",  label: "CM"       },
  { userId: "u-4", name: "Valentina Cruz",          role: "designer",          email: "val@socialscore.mx",    password: "Valen2025",  label: "Diseñ."   },
  { userId: "u-6", name: "Nova Tech",               role: "client",            email: "hola@novatech.mx",      password: "NovaT2025",  label: "Cliente"  },
] as const;

const ROLE_COLORS: Record<string, string> = {
  admin:             "#8B7EC8",
  community_manager: "#6FAE98",
  designer:          "#6B9EC8",
  client:            "#C4A456",
};

export function LoginForm() {
  const router = useRouter();
  const [email,    setEmail]    = useState("");
  const [password, setPassword] = useState("");
  const [emailErr, setEmailErr] = useState<string | null>(null);
  const [passErr,  setPassErr]  = useState<string | null>(null);
  const [loginErr, setLoginErr] = useState<string | null>(null);
  const [loading,  setLoading]  = useState(false);
  const [showPass, setShowPass] = useState(false);

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
    setEmailErr(validateEmail(e.target.value));
    setLoginErr(null);
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
    setPassErr(validatePassword(e.target.value));
    setLoginErr(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const eErr = validateEmail(email);
    const pErr = validatePassword(password);
    setEmailErr(eErr); setPassErr(pErr);
    if (eErr || pErr) return;

    setLoading(true);
    await new Promise(r => setTimeout(r, 600));

    const matched = findUserByEmail(email);
    if (!matched) {
      setLoading(false);
      setLoginErr("Correo no encontrado. Usa las credenciales de prueba de abajo.");
      return;
    }

    setMockUser(matched.id);
    setLoading(false);
    router.push("/dashboard");
  };

  const fillDemo = (acc: typeof DEMO_ACCOUNTS[number]) => {
    setEmail(acc.email);
    setPassword(acc.password);
    setEmailErr(null); setPassErr(null); setLoginErr(null);
  };

  const isValid = !emailErr && !passErr && email && password;

  return (
    <div className="space-y-5">
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <Input
          label="Correo electrónico"
          type="email"
          value={email}
          onChange={handleEmailChange}
          error={emailErr}
          placeholder="nombre@dominio.com"
          autoComplete="email"
          autoFocus
        />
        <div className="relative">
          <Input
            label="Contraseña"
            type={showPass ? "text" : "password"}
            value={password}
            onChange={handlePasswordChange}
            error={passErr}
            placeholder="••••••••"
            autoComplete="current-password"
          />
          <button
            type="button"
            onClick={() => setShowPass(v => !v)}
            className="absolute right-3 top-7 text-sm text-[#8B7EC8] font-[family-name:var(--font-ibm-mono)] tracking-wide hover:text-[#6B56B0]"
          >
            {showPass ? "OCULTAR" : "VER"}
          </button>
        </div>

        {loginErr && (
          <p className="text-sm text-[#BE7575] font-[family-name:var(--font-ibm-mono)]">✕ {loginErr}</p>
        )}

        <Button type="submit" variant="primary" size="lg" loading={loading} disabled={!isValid} className="w-full mt-2">
          Iniciar sesión
        </Button>
      </form>

      {/* Demo accounts — 4 roles */}
      <div>
        <div className="flex items-center gap-3 my-4">
          <div className="flex-1 h-px bg-[#E0D9F0]" />
          <span className="text-[10px] text-[#A89EB8] font-[family-name:var(--font-ibm-mono)] uppercase tracking-widest whitespace-nowrap">
            Acceso rápido por rol
          </span>
          <div className="flex-1 h-px bg-[#E0D9F0]" />
        </div>

        <div className="grid grid-cols-2 gap-2">
          {DEMO_ACCOUNTS.map(acc => {
            const color = ROLE_COLORS[acc.role];
            const isSelected = email === acc.email;
            return (
              <button
                key={acc.userId}
                type="button"
                onClick={() => fillDemo(acc)}
                className={`text-left p-2.5 rounded-[4px] border transition-all ${
                  isSelected
                    ? "border-[#8B7EC8] bg-[#EDE8F7]"
                    : "border-[#E0D9F0] bg-white hover:border-[#C4B8E6] hover:bg-[#FAF8FC]"
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <div
                    className="w-5 h-5 rounded-full flex items-center justify-center shrink-0"
                    style={{ backgroundColor: `${color}22`, border: `1px solid ${color}44` }}
                  >
                    <span className="text-[8px] font-bold font-[family-name:var(--font-ibm-mono)]" style={{ color }}>
                      {acc.name.charAt(0)}
                    </span>
                  </div>
                  <span
                    className="text-[8px] px-1.5 py-0.5 rounded-sm font-[family-name:var(--font-ibm-mono)] font-semibold uppercase tracking-wide"
                    style={{ color, backgroundColor: `${color}18` }}
                  >
                    {acc.label}
                  </span>
                </div>
                <p className="text-sm font-medium text-[#2D2635] truncate leading-tight">{acc.name}</p>
                <p className="text-[10px] text-[#A89EB8] font-[family-name:var(--font-ibm-mono)] truncate mt-0.5">{acc.password}</p>
              </button>
            );
          })}
        </div>

        <p className="text-[10px] text-[#C4B8E6] font-[family-name:var(--font-ibm-mono)] text-center mt-3 tracking-widest">
          CLIC EN UNA TARJETA PARA RELLENAR LAS CREDENCIALES
        </p>
      </div>
    </div>
  );
}
