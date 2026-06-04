import Link from "next/link";
import { RegisterForm } from "@/modules/auth/components/RegisterForm";

export default function RegisterPage() {
  return (
    <div>
      <div className="mb-7">
        <h1 className="text-2xl font-bold text-[#2D2635] font-[family-name:var(--font-serif)] mb-1">
          Crea tu cuenta
        </h1>
        <p className="text-sm text-[#7B7490]">
          Regístrate como cliente para gestionar tu marca o perfil
        </p>
      </div>

      <RegisterForm />

      <div className="mt-6 text-center">
        <p className="text-sm text-[#A89EB8]">
          ¿Ya tienes cuenta?{" "}
          <Link
            href="/login"
            className="text-[#8B7EC8] hover:text-[#6B56B0] font-medium transition-colors"
          >
            Inicia sesión
          </Link>
        </p>
      </div>
    </div>
  );
}
