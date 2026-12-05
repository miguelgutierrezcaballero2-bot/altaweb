import { Building2Icon } from "lucide-react";
import { CompanyRegistrationForm } from "@/components/corporate/company-registration-form";
import { Card, CardContent } from "@/components/ui/card";
import { categoryManager } from "@/lib/managers/category-manager";
import { ensureCatalogSeeded } from "@/lib/seed/catalog-seed";

export default function CompanyRegistrationPage() {
  ensureCatalogSeeded();
  const categories = categoryManager
    .findAll()
    .filter((category) => category.isActive)
    .toSorted((left, right) => left.sortOrder - right.sortOrder)
    .map(({ slug, name }) => ({ slug, name }));

  return (
    <main className="mx-auto w-full max-w-7xl space-y-8 px-4 py-10 sm:py-14">
      <header className="max-w-3xl space-y-3">
        <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
          Ventas Corporativas
        </p>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Registra tu empresa
        </h1>
        <p className="text-muted-foreground sm:text-lg">
          Completa los datos de tu negocio y de la persona de contacto para
          probar el formulario de registro corporativo.
        </p>
      </header>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(17rem,0.6fr)]">
        <section aria-labelledby="company-form-title">
          <Card>
            <CardContent className="space-y-5">
              <div>
                <h2
                  id="company-form-title"
                  className="text-xl font-bold tracking-tight"
                >
                  Datos de la empresa
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Completa todos los campos para validar el registro.
                </p>
              </div>
              <CompanyRegistrationForm categories={categories} />
            </CardContent>
          </Card>
        </section>

        <aside aria-label="Información del formulario" className="space-y-4">
          <Card>
            <CardContent className="space-y-3">
              <Building2Icon className="size-6 text-primary" />
              <h2 className="text-lg font-bold tracking-tight">
                Registro corporativo
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Puedes cargar información ficticia para revisar los campos y
                sus validaciones. El envío y almacenamiento se conectarán al
                backend en una etapa posterior.
              </p>
            </CardContent>
          </Card>
        </aside>
      </div>
    </main>
  );
}
