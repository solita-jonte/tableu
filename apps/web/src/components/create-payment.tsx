"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import * as z from "zod"
import { Button } from "@workspace/ui/components/button"
import { Input } from "@workspace/ui/components/input"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@workspace/ui/components/field"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/select";
import { type Payment, type PaymentStatus, PaymentStatusStrs } from "./columns"

const formSchema = z.object({
  id: z
    .string()
    .min(5, "ID must be at least 5 characters.")
    .max(32, "ID must be at most 32 characters."),
  email: z
    .email(),
  amount: z
    .coerce
    .number()
    .min(0.01) as z.ZodNumber,
  status: z
    .enum(PaymentStatusStrs)
})

interface CreatePaymentProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  onAddPayment: (payment: Payment) => void;
}

export function CreatePayment({
  isOpen,
  setIsOpen,
  onAddPayment,
}: CreatePaymentProps) {
  if (!isOpen) {
    return (<></>);
  }

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      id: "",
      email: "",
      amount: 123.45,
      status: "pending" as PaymentStatus,
    },
  })

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">

      <div
        className="absolute inset-0 bg-black/30 backdrop-blur-sm" 
        onClick={() => setIsOpen(false)}
      />

      <Card className="relative w-full sm:max-w-md">
        <CardHeader>
          <CardTitle>Create Payment</CardTitle>
          <CardDescription>
            Enter all the stupid information about the payment.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form id="form-payment" onSubmit={form.handleSubmit(onAddPayment)}>
            <FieldGroup>
              <Controller
                name="id"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-id">
                      ID
                    </FieldLabel>
                    <Input
                      {...field}
                      id="form-id"
                      aria-invalid={fieldState.invalid}
                      placeholder="abcdefgh"
                      autoComplete="off"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
              <Controller
                name="email"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-email">
                      Email
                    </FieldLabel>
                    <Input
                      {...field}
                      id="form-email"
                      aria-invalid={fieldState.invalid}
                      placeholder="someone@acme.com"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
              <Controller
                name="amount"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-amount">
                      Amount
                    </FieldLabel>
                    <Input
                      {...field}
                      type="number"
                      id="form-amount"
                      aria-invalid={fieldState.invalid}
                      placeholder="155.45"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
              <Controller
                name="status"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-status">
                      Amount
                    </FieldLabel>
                    <Select
                      {...field}
                      id="form-status"
                      aria-invalid={fieldState.invalid}
                      onValueChange={(value) => form.setValue("status", value as PaymentStatus)}
                      defaultValue={form.getValues("status")}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                      <SelectContent>
                        {PaymentStatusStrs.map((status) => (
                          <SelectItem key={status} value={status}>
                            {status}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
            </FieldGroup>
          </form>
        </CardContent>
        <CardFooter>
          <Field className="justify-between" orientation="horizontal">
            <Button type="button" variant="outline" onClick={() => setIsOpen(false)}>
              Cancel
            </Button>
            <Field className="w-auto" orientation="horizontal">
              <Button type="button" variant="outline" onClick={() => form.reset()}>
                Reset
              </Button>
              <Button type="submit" form="form-payment">
                Submit
              </Button>
            </Field>
          </Field>
        </CardFooter>
      </Card>
    </div>
  )
}
