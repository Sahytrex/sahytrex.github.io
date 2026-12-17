import * as Dialog from "@radix-ui/react-dialog"
import { X } from "lucide-react"
import { Button } from "./button"

export function Detail({ trigger, title, children }) {
  return <Dialog.Root>
    <Dialog.Trigger asChild>{trigger}</Dialog.Trigger>
    <Dialog.Portal>
      <Dialog.Overlay className="fixed inset-0 z-10 bg-black/65 backdrop-blur-sm" />
      <Dialog.Content className="glass detail">
        <Dialog.Title className="text-3xl font-bold pr-10">{title}</Dialog.Title>
        <Dialog.Description className="mt-5 text-slate-300 leading-7">{children}</Dialog.Description>
        <Dialog.Close asChild><Button variant="icon" className="absolute top-5 right-5" aria-label="Close"><X /></Button></Dialog.Close>
      </Dialog.Content>
    </Dialog.Portal>
  </Dialog.Root>
}
