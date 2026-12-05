"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2Icon, ClipboardListIcon } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface CompanyCategory {
  slug: string;
  name: string;
}

const companyRegistrationSchema = z.object({
  businessName: z.string().trim().min(2, "Ingresa la razón social."),
  ruc: z.string().regex(/^\d{11}$/, "Ingresa un RUC de 11 dígitos."),
  contactName: z.string().trim().min(2, "Ingresa el nombre de contacto."),
  email: z.email("Ingresa un correo válido."),
  phone: z
    .string()
    .regex(/^[+]?[\d\s()-]{7,20}$/, "Ingresa un teléfono válido."),
  category: z.string().min(1, "Selecciona un rubro."),
  city: z.string().trim().min(2, "Ingresa la ciudad."),
});

type CompanyRegistrationValues = z.infer<typeof companyRegistrationSchema>;

export function CompanyRegistrationForm({
  categories,
}: {
  categories: CompanyCategory[];
}) {
  const [validatedValues, setValidatedValues] =
    useState<CompanyRegistrationValues | null>(null);
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<CompanyRegistrationValues>({
    resolver: zodResolver(companyRegistrationSchema),
    mode: "onBlur",
    defaultValues: {
      businessName: "",
      ruc: "",
      contactName: "",
      email: "",
      phone: "",
      category: "",
      city: "",
    },
  });

  function loadTestData() {
    setValidatedValues(null);
    setValue("businessName", "Gastronomía Demo S.A.C.", {
      shouldDirty: true,
      shouldValidate: true,
    });
    setValue("ruc", "20123456789", {
      shouldDirty: true,
      shouldValidate: true,
    });
    setValue("contactName", "Ana Pérez", {
      shouldDirty: true,
      shouldValidate: true,
    });
    setValue("email", "ana@empresa-demo.pe", {
      shouldDirty: true,
      shouldValidate: true,
    });
    setValue("phone", "+51 999 123 456", {
      shouldDirty: true,
      shouldValidate: true,
    });
    setValue(
      "category",
      categories.find((category) => category.slug === "cafeterias")?.slug ??
        categories[0]?.slug ??
        "otro",
      { shouldDirty: true, shouldValidate: true },
    );
    setValue("city", "Lima", {
      shouldDirty: true,
      shouldValidate: true,
    });
  }

  function submitForValidation(values: CompanyRegistrationValues) {
    setValidatedValues(values);
  }

  const validatedCategoryName = validatedValues
    ? validatedValues.category === "otro"
      ? "Otro"
      : categories.find(
          (category) => category.slug === validatedValues.category,
        )?.name ?? validatedValues.category
    : "";

  return (
    <div className="space-y-5">
      <p className="rounded-lg border border-secondary/40 bg-secondary/10 px-3 py-2 text-sm text-muted-foreground">
        Formulario de prueba: los datos se validan en esta página, pero todavía
        no se envían ni guardan. La conexión con el backend queda pendiente.
      </p>

      <div className="flex justify-end">
        <Button type="button" variant="outline" size="sm" onClick={loadTestData}>
          <ClipboardListIcon data-icon="inline-start" />
          Cargar datos ficticios
        </Button>
      </div>

      <form
        className="space-y-5"
        noValidate
        onChange={() => setValidatedValues(null)}
        onSubmit={handleSubmit(submitForValidation)}
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5 sm:col-span-2">
            <Label htmlFor="businessName">Razón social</Label>
            <Input
              id="businessName"
              placeholder="Gastronomía Demo S.A.C."
              autoComplete="organization"
              required
              aria-invalid={Boolean(errors.businessName)}
              {...register("businessName")}
            />
            {errors.businessName && (
              <p className="text-xs text-destructive">
                {errors.businessName.message}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="ruc">RUC</Label>
            <Input
              id="ruc"
              inputMode="numeric"
              maxLength={11}
              placeholder="20123456789"
              required
              aria-invalid={Boolean(errors.ruc)}
              {...register("ruc")}
            />
            {errors.ruc && (
              <p className="text-xs text-destructive">{errors.ruc.message}</p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="contactName">Nombre de contacto</Label>
            <Input
              id="contactName"
              autoComplete="name"
              placeholder="Ana Pérez"
              required
              aria-invalid={Boolean(errors.contactName)}
              {...register("contactName")}
            />
            {errors.contactName && (
              <p className="text-xs text-destructive">
                {errors.contactName.message}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="email">Correo</Label>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="ana@empresa-demo.pe"
              required
              aria-invalid={Boolean(errors.email)}
              {...register("email")}
            />
            {errors.email && (
              <p className="text-xs text-destructive">{errors.email.message}</p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="phone">Teléfono</Label>
            <Input
              id="phone"
              type="tel"
              autoComplete="tel"
              placeholder="+51 999 123 456"
              required
              aria-invalid={Boolean(errors.phone)}
              {...register("phone")}
            />
            {errors.phone && (
              <p className="text-xs text-destructive">{errors.phone.message}</p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="category">Rubro</Label>
            <select
              id="category"
              required
              aria-invalid={Boolean(errors.category)}
              className="h-10 w-full rounded-md border border-input bg-card px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive"
              {...register("category")}
            >
              <option value="">Selecciona un rubro…</option>
              {categories.map((category) => (
                <option key={category.slug} value={category.slug}>
                  {category.name}
                </option>
              ))}
              <option value="otro">Otro</option>
            </select>
            {errors.category && (
              <p className="text-xs text-destructive">
                {errors.category.message}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="city">Ciudad</Label>
            <Input
              id="city"
              autoComplete="address-level2"
              placeholder="Lima"
              required
              aria-invalid={Boolean(errors.city)}
              {...register("city")}
            />
            {errors.city && (
              <p className="text-xs text-destructive">{errors.city.message}</p>
            )}
          </div>
        </div>

        <Button type="submit" className="w-full sm:w-auto">
          <CheckCircle2Icon data-icon="inline-start" />
          Validar datos
        </Button>
      </form>

      {validatedValues && (
        <Card
          role="region"
          aria-label="Datos validados"
          className="border-primary/30 bg-primary/5"
        >
          <CardContent className="space-y-3">
            <h2 className="text-lg font-bold tracking-tight">
              Campos validados correctamente
            </h2>
            <dl className="grid gap-2 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-muted-foreground">Razón social</dt>
                <dd className="font-medium">{validatedValues.businessName}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">RUC</dt>
                <dd className="font-medium">{validatedValues.ruc}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Contacto</dt>
                <dd className="font-medium">{validatedValues.contactName}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Correo</dt>
                <dd className="font-medium">{validatedValues.email}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Teléfono</dt>
                <dd className="font-medium">{validatedValues.phone}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Rubro</dt>
                <dd className="font-medium">{validatedCategoryName}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Ciudad</dt>
                <dd className="font-medium">{validatedValues.city}</dd>
              </div>
            </dl>
            <p className="text-xs text-muted-foreground">
              Estos datos solo se validaron localmente; no se enviaron ni se
              guardaron.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
