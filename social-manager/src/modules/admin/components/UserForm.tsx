"use client";
import { useState }         from "react";
import { Input }            from "@/components/ui/Input";
import { Select }           from "@/components/ui/Select";
import { Button }           from "@/components/ui/Button";
import { CategoryPicker }   from "@/components/ui/CategoryPicker";
import { SpecialtyPicker }  from "@/components/ui/SpecialtyPicker";
import { validateName }     from "@/modules/auth/validations/nameValidation";
import { validateEmail }    from "@/modules/auth/validations/emailValidation";
import { validatePassword } from "@/modules/auth/validations/passwordValidation";
import type { User, UserRole, UserFormData } from "@/types";

interface UserFormProps {
  initialData?: User | null;
  onSubmit: (data: UserFormData) => void;
  onCancel: () => void;
}

const OPERATIONAL_ROLES: UserRole[] = ["community_manager", "designer"];

export function UserForm({ initialData, onSubmit, onCancel }: UserFormProps) {
  const isEdit = !!initialData;

  const [name,        setName]        = useState(initialData?.name    ?? "");
  const [email,       setEmail]       = useState(initialData?.email   ?? "");
  const [password,    setPassword]    = useState("");
  const [role,        setRole]        = useState<UserRole>(initialData?.role ?? "community_manager");
  const [categories,  setCategories]  = useState<string[]>(
    initialData?.categories.map(c => c.id) ?? []
  );
  const [specialties, setSpecialties] = useState<string[]>(
    initialData?.specialties.map(s => s.id) ?? []
  );

  const [nameErr,       setNameErr]       = useState<string | null>(null);
  const [emailErr,      setEmailErr]      = useState<string | null>(null);
  const [passErr,       setPassErr]       = useState<string | null>(null);
  const [categoriesErr, setCategoriesErr] = useState<string | null>(null);
  const [loading,       setLoading]       = useState(false);

  const isOperational = OPERATIONAL_ROLES.includes(role);

  const isFormValid =
    !nameErr && name.trim().length >= 3 &&
    !emailErr && email.trim() &&
    (isEdit || (!passErr && password.trim().length >= 8)) &&
    (!isOperational || categories.length > 0);

  const handleRoleChange = (newRole: UserRole) => {
    setRole(newRole);
    if (!OPERATIONAL_ROLES.includes(newRole)) {
      setCategories([]);
      setSpecialties([]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const nErr = validateName(name);
    const eErr = validateEmail(email);
    const pErr = isEdit ? null : validatePassword(password);
    const cErr = isOperational && categories.length === 0
      ? "Selecciona al menos una categoría para este rol"
      : null;
    setNameErr(nErr); setEmailErr(eErr); setPassErr(pErr); setCategoriesErr(cErr);
    if (nErr || eErr || pErr || cErr) return;

    setLoading(true);
    await new Promise(r => setTimeout(r, 400));
    setLoading(false);
    onSubmit({ name, email, password: isEdit ? undefined : password, role, categories, specialties });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {/* ── Datos básicos ── */}
      <Input
        label="Nombre completo"
        type="text"
        value={name}
        onChange={e => { setName(e.target.value); setNameErr(validateName(e.target.value)); }}
        error={nameErr}
        placeholder="Ej. Sofía Ramírez"
        autoFocus
      />
      <Input
        label="Correo electrónico"
        type="email"
        value={email}
        onChange={e => { setEmail(e.target.value); setEmailErr(validateEmail(e.target.value)); }}
        error={emailErr}
        placeholder="nombre@dominio.com"
      />
      {!isEdit && (
        <Input
          label="Contraseña"
          type="password"
          value={password}
          onChange={e => { setPassword(e.target.value); setPassErr(validatePassword(e.target.value)); }}
          error={passErr}
          placeholder="Mín. 8 caracteres, 1 mayúscula, 1 número"
        />
      )}
      <Select
        label="Rol"
        value={role}
        onChange={e => handleRoleChange(e.target.value as UserRole)}
        disabled={isEdit && initialData?.role === "admin"}
        options={[
          { value: "admin",             label: "Administrador" },
          { value: "community_manager", label: "Community Manager" },
          { value: "designer",          label: "Diseñador / Editor" },
          { value: "client",            label: "Cliente / Marca" },
        ]}
      />

      {/* ── Perfil profesional (solo CM y Diseñador) ── */}
      {isOperational && (
        <div className="pt-2 border-t border-[#F0EBF8] space-y-4">
          <p className="text-sm text-[#8B7EC8] font-[family-name:var(--font-ibm-mono)] uppercase tracking-widest">
            Perfil profesional
          </p>
          <p className="text-sm text-[#7B7490] font-[family-name:var(--font-ibm-mono)] -mt-2">
            Las categorías y especialidades permiten al sistema recomendar este usuario para campañas compatibles.
          </p>
          <CategoryPicker
            selected={categories}
            onChange={cats => {
              setCategories(cats);
              setCategoriesErr(isOperational && cats.length === 0 ? "Selecciona al menos una categoría" : null);
            }}
          />
          {categoriesErr && (
            <p className="text-sm text-[#BE7575] font-[family-name:var(--font-ibm-mono)]">{categoriesErr}</p>
          )}
          <SpecialtyPicker selected={specialties} onChange={setSpecialties} />
        </div>
      )}

      <div className="flex gap-2 pt-1">
        <Button type="submit" variant="primary" loading={loading} disabled={!isFormValid} className="flex-1">
          {isEdit ? "Guardar cambios" : "Crear usuario"}
        </Button>
        <Button type="button" variant="ghost" onClick={onCancel}>
          Cancelar
        </Button>
      </div>
    </form>
  );
}
