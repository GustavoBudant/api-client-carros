"use client";

import { useCallback, useEffect, useState } from "react";
import { AlertCircle, Car, Plus, RefreshCw } from "lucide-react";
import { toast } from "sonner";

import { CarroDeleteDialog } from "@/components/carros/carro-delete-dialog";
import { CarroFormDialog } from "@/components/carros/carro-form-dialog";
import { CarrosTable } from "@/components/carros/carros-table";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  createCarro,
  deleteCarro,
  getErrorMessage,
  listCarros,
  updateCarro,
  type Carro,
  type CarroInput,
} from "@/lib/api/carros";

export function CarrosView() {
  const [carros, setCarros] = useState<Carro[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [formOpen, setFormOpen] = useState(false);
  const [formSession, setFormSession] = useState(0);
  const [editing, setEditing] = useState<Carro | null>(null);

  const [deleting, setDeleting] = useState<Carro | null>(null);
  const [deletePending, setDeletePending] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      setCarros(await listCarros());
    } catch (loadError) {
      setError(getErrorMessage(loadError));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    listCarros()
      .then((data) => {
        if (!cancelled) {
          setCarros(data);
        }
      })
      .catch((loadError: unknown) => {
        if (!cancelled) {
          setError(getErrorMessage(loadError));
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  function openCreate() {
    setEditing(null);
    setFormSession((session) => session + 1);
    setFormOpen(true);
  }

  function openEdit(carro: Carro) {
    setEditing(carro);
    setFormSession((session) => session + 1);
    setFormOpen(true);
  }

  function handleOpenChange(open: boolean) {
    setFormOpen(open);

    if (!open) {
      setEditing(null);
    }
  }

  async function handleSave(data: CarroInput) {
    try {
      if (editing) {
        await updateCarro(editing.id, data);
        toast.success("Carro atualizado com sucesso.");
      } else {
        await createCarro(data);
        toast.success("Carro cadastrado com sucesso.");
      }

      setFormOpen(false);
      setEditing(null);
      await load();
    } catch (saveError) {
      toast.error(getErrorMessage(saveError));
    }
  }

  function openDelete(carro: Carro) {
    setDeleting(carro);
  }

  function handleDeleteOpenChange(open: boolean) {
    if (!open && !deletePending) {
      setDeleting(null);
    }
  }

  async function handleDelete() {
    if (!deleting) {
      return;
    }

    setDeletePending(true);

    try {
      await deleteCarro(deleting.id);
      toast.success("Carro excluído com sucesso.");
      setDeleting(null);
      await load();
    } catch (deleteError) {
      toast.error(getErrorMessage(deleteError));
    } finally {
      setDeletePending(false);
    }
  }

  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-10 sm:px-6 lg:py-16">
      <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
            <Car className="size-4" />
            API Client · mockapi.io
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">
            Carros
          </h1>
          <p className="mt-1 text-muted-foreground">
            Liste, cadastre, edite e exclua carros consumindo a API do
            mockapi.io.
          </p>
        </div>

        <Button onClick={openCreate} className="sm:self-end">
          <Plus className="size-4" />
          Novo carro
        </Button>
      </header>

      <Card>
        <CardHeader className="border-b">
          <CardTitle>Lista de carros</CardTitle>
          <CardDescription>
            {loading
              ? "Carregando registros..."
              : carros.length === 1
                ? "1 carro cadastrado"
                : `${carros.length} carros cadastrados`}
          </CardDescription>
          <CardAction>
            <Button
              variant="outline"
              size="sm"
              onClick={() => void load()}
              disabled={loading}
            >
              <RefreshCw
                className={`size-4 ${loading ? "animate-spin" : ""}`}
              />
              Recarregar
            </Button>
          </CardAction>
        </CardHeader>

        <CardContent className="pt-6">
          {error ? (
            <div
              role="alert"
              className="mb-4 flex flex-col gap-3 rounded-lg border border-destructive/40 bg-destructive/5 p-4 text-sm sm:flex-row sm:items-start sm:justify-between"
            >
              <div className="flex gap-3">
                <AlertCircle className="mt-0.5 size-4 shrink-0 text-destructive" />
                <div>
                  <p className="font-medium text-destructive">
                    Não foi possível carregar os carros
                  </p>
                  <p className="mt-1 text-muted-foreground">{error}</p>
                </div>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => void load()}
                className="shrink-0"
              >
                Tentar novamente
              </Button>
            </div>
          ) : null}

          <CarrosTable
            carros={carros}
            loading={loading}
            onEdit={openEdit}
            onDelete={openDelete}
          />
        </CardContent>
      </Card>

      <footer className="mt-6 text-center text-xs text-muted-foreground">
        Consumindo o recurso{" "}
        <code className="rounded bg-muted px-1.5 py-0.5 font-mono">
          /carros
        </code>{" "}
        da API mockapi.io.
      </footer>

      <CarroFormDialog
        key={formSession}
        open={formOpen}
        onOpenChange={handleOpenChange}
        carro={editing}
        onSubmit={handleSave}
      />

      <CarroDeleteDialog
        carro={deleting}
        onOpenChange={handleDeleteOpenChange}
        onConfirm={() => void handleDelete()}
        pending={deletePending}
      />
    </main>
  );
}
