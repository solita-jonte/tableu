import * as React from "react"
import {
  type Row,
} from "@tanstack/table-core"
import { columns, type Payment } from "./columns"
import { DataTable } from "./data-table"
import { CreatePayment } from "./create-payment"
import { toast } from "sonner"

let data: Payment[] = [
  {
    id: "728ed52f",
    amount: 100,
    status: "pending",
    email: "m@example.com",
  },
  {
    id: "abcd4234",
    amount: 211.22,
    status: "success",
    email: "me@where.what",
  },
  {
    id: "ely34t",
    amount: 1171.50,
    status: "success",
    email: "me@where.what",
  },
  {
    id: "34tlhsdg",
    amount: 55,
    status: "success",
    email: "svein@sysselman.no",
  },
  {
    id: "oij4t",
    amount: 301.03,
    status: "success",
    email: "politi@politi.no",
  },
  {
    id: "asdflkw43",
    amount: 2234.23,
    status: "success",
    email: "oj@crack.nu",
  },
  {
    id: "lh4t4dg",
    amount: 546.45,
    status: "success",
    email: "qua@dala.net",
  },
  {
    id: "l24tsdg",
    amount: 45745.78,
    status: "success",
    email: "me@where.what",
  },
  {
    id: "2ksgdsdg",
    amount: 45.2,
    status: "success",
    email: "me@where.what",
  },
  {
    id: "lkhw4tsdg",
    amount: 14.5,
    status: "success",
    email: "you@where.what",
  },
  {
    id: "asdfkwt",
    amount: 560,
    status: "success",
    email: "me@online.now",
  },
  {
    id: "khwtkuhsdg",
    amount: 56533,
    status: "success",
    email: "me@netherlands.nl",
  },
]

export default function DemoTable({className}: {className: string}) {
  const [tableData, setTableData] = React.useState(data);
  const [rowSelection, setRowSelection] = React.useState({})
  const [showCreatePayment, setShowCreatePayment] = React.useState(false);

  function showCreatePaymentDialog() {
    setShowCreatePayment(true);
  }

  function deleteRows(rows: Row<Payment>[]) {
    const origLen = tableData.length;
    let filteredData = tableData;
    for (const row of rows) {
      const payment = row.original;
      filteredData = filteredData.filter((p) => p.id !== payment.id);
    }
    setTableData(filteredData);
    setRowSelection({});
    toast.info(`${origLen - filteredData.length} payments removed`)
  }

  function addPayment(payment: Payment) {
    setTableData([payment, ...tableData]);
    setShowCreatePayment(false);
    toast.info("Payment created!")
  }

  return (
    <div className={className + " container mx-auto py-10"}>
      <CreatePayment isOpen={showCreatePayment} setIsOpen={setShowCreatePayment} onAddPayment={addPayment}/>
      <DataTable columns={columns} data={tableData} onCreate={showCreatePaymentDialog} onDeleteRows={deleteRows} rowSelection={rowSelection} setRowSelection={setRowSelection} />
    </div>
  )
}
