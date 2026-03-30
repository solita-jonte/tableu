import { Toaster } from "@workspace/ui/components/sonner";
import DemoTable from "./components/demo-table"

export function App() {
  return (
    <div className="flex min-h-svh p-6">
      <div className="flex max-w-md min-w-0 flex-col gap-4 text-sm leading-loose">
        <div className="min-w-120">
          <DemoTable className="sometable"></DemoTable>
        </div>
      </div>
      <Toaster position="top-center" />
    </div>
  )
}
