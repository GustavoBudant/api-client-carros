"use client";

import { useState, type FormEvent } from "react";
import { Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Carro, CarroInput } from "@/lib/api/carros";

type CarroFormDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  carro: Carro | null;
  onSubmit: (data: CarroInput) => Promise<void>;
};

type FieldErrors = Partial<Record<keyof CarroInput, string>>;

export function CarroFormDialog({
  open,
  onOpenChange,
  carro,
  onSubmit,
}: CarroFormDialogProps) {
  const [marca, setMarca] = useState(carro?.marca ?? "");
  const [modelo, setModelo] = useState(carro?.modelo ?? "");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [saving, setSaving] = useState(false);

  const editing = carro !== null;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors: FieldErrors = {};

    if (!marca.trim()) {
      nextErrors.marca = "Informe a marca.";
    }

    if (!modelo.trim()) {
      nextErrors.modelo = "Informe o modelo.";
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setSaving(true);

    try {
      await onSubmit({ marca: marca.trim(), modelo: modelo.trim() });
    } finally {
      setSaving(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{editing ? "Editar carro" : "Novo carro"}</DialogTitle>
          <DialogDescription>
            {editing
              ? "Atualize a marca e o modelo do carro selecionado."
              : "Preencha os dados para cadastrar um novo carro na API."}
          </DialogDescription>
        </DialogHeader>

        <form id="carro-form" onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="marca">Marca</Label>
            <Input
              id="marca"
              value={marca}
              onChange={(event) => setMarca(event.target.value)}
              placeholder="Ex.: Volkswagen"
              autoComplete="off"
              disabled={saving}
              aria-invalid={Boolean(errors.marca)}
              aria-describedby={errors.marca ? "marca-error" : undefined}
            />
            {errors.marca ? (
              <p id="marca-error" className="text-sm text-destructive">
                {errors.marca}
              </p>
            ) : null}
          </div>

          <div className="space-y-2">
            <Label htmlFor="modelo">Modelo</Label>
            <Input
              id="modelo"
              value={modelo}
              onChange={(event) => setModelo(event.target.value)}
              placeholder="Ex.: Golf"
              autoComplete="off"
              disabled={saving}
              aria-invalid={Boolean(errors.modelo)}
              aria-describedby={errors.modelo ? "modelo-error" : undefined}
            />
            {errors.modelo ? (
              <p id="modelo-error" className="text-sm text-destructive">
                {errors.modelo}
              </p>
            ) : null}
          </div>
        </form>

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={saving}
          >
            Cancelar
          </Button>
          <Button type="submit" form="carro-form" disabled={saving}>
            {saving ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                Salvando...
              </>
            ) : editing ? (
              "Salvar alterações"
            ) : (
              "Cadastrar carro"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
