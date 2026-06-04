"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Input }           from "@/components/ui/Input";
import { Button }          from "@/components/ui/Button";
import { Select }          from "@/components/ui/Select";
import { CategoryPicker }  from "@/components/ui/CategoryPicker";
import { NetworkPicker }   from "@/components/ui/NetworkPicker";
import { validateName }                               from "@/modules/auth/validations/nameValidation";
import { validateEmail }                              from "@/modules/auth/validations/emailValidation";
import { validatePassword, validateConfirmPassword }  from "@/modules/auth/validations/passwordValidation";
import type { ClientAccountType, SocialNetworkCode } from "@/types";

export function RegisterForm() {
  const router = useRouter();

  /* ── Paso actual ── */
  const [step, setStep] = useState<1 | 2>(1);

  /* ── Campos paso 1 ── */
  const [name,        setName]        = useState("");
  const [email,       setEmail]       = useState("");
  const [pass,        setPass]        = useState("");
  const [confirm,     setConfirm]     = useState("");
  const [accountType, setAccountType] = useState<ClientAccountType>("personal");
  const [showPass,    setShowPass]    = useState(false);

  /* ── Errores paso 1 ── */
  const [nameErr,    setNameErr]    = useState<string | null>(null);
  const [emailErr,   setEmailErr]   = useState<string | null>(null);
  const [passErr,    setPassErr]    = useState<string | null>(null);
  const [confirmErr, setConfirmErr] = useState<string | null>(null);

  /* ── Campos paso 2 ── */
  const [categories, setCategories] = useState<string[]>([]);
  const [networks,   setNetworks]   = useState<SocialNetworkCode[]>([]);
  const [catErr,     setCatErr]     = useState<string | null>(null);
  const [netErr,     setNetErr]     = useState<string | null>(null);
  const [loading,    setLoading]    = useState(false);

  /* ── Handlers paso 1 ── */
  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
    setNameErr(validateName(e.target.value));
  };
  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
    setEmailErr(validateEmail(e.target.value));
  };
  const handlePassChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPass(e.target.value);
    setPassErr(validatePassword(e.target.value));
    if (confirm) setConfirmErr(validateConfirmPassword(e.target.value, confirm));
  };
  const handleConfirmChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setConfirm(e.target.value);
    setConfirmErr(validateConfirmPassword(pass, e.target.value));
  };

  const step1Valid = !nameErr && !emailErr && !passErr && !confirmErr && name && email && pass && confirm;

  const goToStep2 = (e: React.FormEvent) => {
    e.preventDefault();
    const nErr = validateName(name);
    const eErr = validateEmail(email);
    const pErr = validatePassword(pass);
    const cErr = validateConfirmPassword(pass, confirm);
    setNameErr(nErr); setEmailErr(eErr); setPassErr(pErr); setConfirmErr(cErr);
    if (nErr || eErr || pErr || cErr) return;
    setStep(2);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (categories.length === 0) {
      setCatErr("Selecciona al menos una categoría");
      return;
    }
    if (networks.length === 0) {
      setNetErr("Selecciona al menos una red social");
      return;
    }
    setCatErr(null);
    setNetErr(null);
    setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    setLoading(false);
    router.push("/dashboard");
  };

  /* ── Indicador de pasos ── */
  const StepIndicator = () => (
    <div className="flex items-center justify-center gap-2 mb-6">
      <div className={`w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold font-[family-name:var(--font-ibm-mono)] transition-all ${
        step === 1 ? "bg-[#8B7EC8] text-white" : "bg-[#E0D9F0] text-[#8B7EC8]"
      }`}>1</div>
      <div className="w-8 h-px bg-[#E0D9F0]" />
      <div className={`w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold font-[family-name:var(--font-ibm-mono)] transition-all ${
        step === 2 ? "bg-[#8B7EC8] text-white" : "bg-[#E0D9F0] text-[#A89EB8]"
      }`}>2</div>
    </div>
  );

  if (step === 1) {
    return (
      <form onSubmit={goToStep2} className="space-y-4" noValidate>
        <StepIndicator />

        <Input
          label="Nombre completo o razón social"
          type="text"
          value={name}
          onChange={handleNameChange}
          error={nameErr}
          placeholder="Ej. Empresa Ejemplo S.A. de C.V."
          autoFocus
        />
        <Input
          label="Correo electrónico"
          type="email"
          value={email}
          onChange={handleEmailChange}
          error={emailErr}
          placeholder="contacto@empresa.com"
          autoComplete="email"
        />
        <div className="relative">
          <Input
            label="Contraseña"
            type={showPass ? "text" : "password"}
            value={pass}
            onChange={handlePassChange}
            error={passErr}
            placeholder="Mín. 8 caracteres, una mayúscula y un número"
            autoComplete="new-password"
          />
          <button
            type="button"
            onClick={() => setShowPass(v => !v)}
            className="absolute right-3 top-7 text-sm text-[#8B7EC8] font-[family-name:var(--font-ibm-mono)] tracking-wide hover:text-[#6B56B0]"
          >
            {showPass ? "OCULTAR" : "VER"}
          </button>
        </div>
        <Input
          label="Confirmar contraseña"
          type={showPass ? "text" : "password"}
          value={confirm}
          onChange={handleConfirmChange}
          error={confirmErr}
          placeholder="Repite tu contraseña"
          autoComplete="new-password"
        />

        <Select
          label="Tipo de cuenta"
          value={accountType}
          onChange={e => setAccountType(e.target.value as ClientAccountType)}
          options={[
            { value: "personal", label: "Perfil Personal" },
            { value: "empresa",  label: "Empresa" },
          ]}
        />

        <p className="text-sm text-[#A89EB8] pt-1">
          Al registrarte aceptas los{" "}
          <span className="text-[#8B7EC8] cursor-pointer hover:underline">Términos de uso</span>{" "}
          y la{" "}
          <span className="text-[#8B7EC8] cursor-pointer hover:underline">Política de privacidad</span>.
        </p>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={!step1Valid}
          className="w-full"
        >
          Continuar →
        </Button>
      </form>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <StepIndicator />

      <p className="text-sm text-[#7B7490] font-[family-name:var(--font-ibm-mono)]">
        Cuéntanos sobre tu{" "}
        {accountType === "empresa" ? "empresa" : "perfil"} para que podamos conectarte con el equipo adecuado.
      </p>

      <CategoryPicker
        selected={categories}
        onChange={cats => { setCategories(cats); if (cats.length > 0) setCatErr(null); }}
      />
      {catErr && (
        <p className="text-sm text-[#BE7575] font-[family-name:var(--font-ibm-mono)] -mt-2">{catErr}</p>
      )}

      <NetworkPicker
        selected={networks}
        onChange={codes => { setNetworks(codes); if (codes.length > 0) setNetErr(null); }}
        error={netErr}
      />

      <div className="flex gap-2 pt-1">
        <Button
          type="button"
          variant="ghost"
          onClick={() => setStep(1)}
          className="flex-1"
        >
          ← Atrás
        </Button>
        <Button
          type="submit"
          variant="primary"
          size="lg"
          loading={loading}
          disabled={categories.length === 0 || networks.length === 0}
          className="flex-1"
        >
          Crear cuenta de cliente
        </Button>
      </div>
    </form>
  );
}
