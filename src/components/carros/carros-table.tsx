"use client";

import { Car, Pencil, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { Carro } from "@/lib/api/carros";

type CarrosTableProps = {
  carros: Carro[];
  loading: boolean;
  onEdit: (carro: Carro) => void;
  onDelete: (carro: Carro) => void;
};

export function CarrosTable({
  carros,
  loading,
  onEdit,
  onDelete,
}: CarrosTableProps) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-24">ID</TableHead>
          <TableHead>Marca</TableHead>
          <TableHead>Modelo</TableHead>
          <TableHead className="w-28 text-right">Ações</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {loading ? (
          Array.from({ length: 3 }).map((_, index) => (
            <TableRow key={`skeleton-${index}`}>
              <TableCell>
                <Skeleton className="h-4 w-10" />
              </TableCell>
              <TableCell>
                <Skeleton className="h-4 w-32" />
              </TableCell>
              <TableCell>
                <Skeleton className="h-4 w-24" />
              </TableCell>
              <TableCell>
                <div className="flex justify-end gap-1">
                  <Skeleton className="size-8 rounded-md" />
                  <Skeleton className="size-8 rounded-md" />
                </div>
              </TableCell>
            </TableRow>
          ))
        ) : carros.length === 0 ? (
          <TableRow>
            <TableCell colSpan={4} className="h-32 text-center">
              <div className="flex flex-col items-center gap-2 text-muted-foreground">
                <Car className="size-6" />
                <p className="text-sm">
                  Nenhum carro cadastrado ainda. Clique em “Novo carro” para
                  começar.
                </p>
              </div>
            </TableCell>
          </TableRow>
        ) : (
          carros.map((carro) => (
            <TableRow key={carro.id}>
              <TableCell className="font-mono text-xs text-muted-foreground">
                {carro.id}
              </TableCell>
              <TableCell className="font-medium">{carro.marca}</TableCell>
              <TableCell>{carro.modelo}</TableCell>
              <TableCell>
                <div className="flex justify-end gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onEdit(carro)}
                    aria-label={`Editar ${carro.marca} ${carro.modelo}`}
                    title="Editar"
                  >
                    <Pencil className="size-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onDelete(carro)}
                    aria-label={`Excluir ${carro.marca} ${carro.modelo}`}
                    title="Excluir"
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="size-4" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  );
}
