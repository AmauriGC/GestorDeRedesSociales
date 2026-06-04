import Link from "next/link";
import { LoginForm } from "@/modules/auth/components/LoginForm";

export default function LoginPage() {
  return (
    <div>
      <div className="mb-7">
        <h1 className="text-2xl font-bold text-[#2D2635] font-[family-name:var(--font-serif)] mb-1">
          Bienvenido de vuelta
        </h1>
        <p className="text-sm text-[#7B7490]">
          Ingresa tus credenciales para continuar
        </p>
      </div>

      <LoginForm />

      <div className="mt-6 text-center">
        <p className="text-sm text-[#A89EB8]">
          ¿Eres cliente nuevo?{" "}
          <Link
            href="/register"
            className="text-[#8B7EC8] hover:text-[#6B56B0] font-medium transition-colors"
          >
            Crea tu cuenta aquí
          </Link>
        </p>
        <p className="text-sm text-[#C4B8E6] mt-4 font-[family-name:var(--font-ibm-mono)] tracking-widest">
          USUARIOS INTERNOS: ACCESO SOLO VÍA ADMINISTRADOR
        </p>
      </div>
    </div>
  );
}
