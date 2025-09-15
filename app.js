import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import jsPDF from "jspdf";
import "jspdf-autotable";

export default function BuildingCommitteeApp() {
  const [residents, setResidents] = useState([]);
  const [payments, setPayments] = useState([]);
  const [expenses, setExpenses] = useState([]);

  const [residentName, setResidentName] = useState("");
  const [apartment, setApartment] = useState("");
  const [phone, setPhone] = useState("");

  const [paymentResident, setPaymentResident] = useState("");
  const [paymentAmount, setPaymentAmount] = useState("");

  const [expenseTitle, setExpenseTitle] = useState("");
  const [expenseAmount, setExpenseAmount] = useState("");

  const addResident = () => {
    if (!residentName || !apartment) return;
    setResidents([...residents, { name: residentName, apartment, phone }]);
    setResidentName("");
    setApartment("");
    setPhone("");
  };

  const addPayment = () => {
    if (!paymentResident || !paymentAmount) return;
    setPayments([...payments, { resident: paymentResident, amount: Number(paymentAmount) }]);
    setPaymentResident("");
    setPaymentAmount("");
  };

  const addExpense = () => {
    if (!expenseTitle || !expenseAmount) return;
    setExpenses([...expenses, { title: expenseTitle, amount: Number(expenseAmount) }]);
    setExpenseTitle("");
    setExpenseAmount("");
  };

  const totalIncome = payments.reduce((sum, p) => sum + p.amount, 0);
  const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);
  const balance = totalIncome - totalExpenses;

  const exportPDF = () => {
    const doc = new jsPDF();
    doc.text("Building Committee Monthly Report", 14, 20);

    doc.autoTable({
      head: [["Resident", "Amount"]],
      body: payments.map((p) => [p.resident, `$${p.amount}`]),
      startY: 30,
      theme: "grid",
      headStyles: { fillColor: [41, 128, 185] },
    });

    const expensesStartY = doc.lastAutoTable.finalY + 10;
    doc.autoTable({
      head: [["Expense", "Amount"]],
      body: expenses.map((e) => [e.title, `$${e.amount}`]),
      startY: expensesStartY,
      theme: "grid",
      headStyles: { fillColor: [192, 57, 43] },
    });

    const summaryY = doc.lastAutoTable.finalY + 20;
    doc.text(`Total Income: $${totalIncome}`, 14, summaryY);
    doc.text(`Total Expenses: $${totalExpenses}`, 14, summaryY + 10);
    doc.text(`Balance: $${balance}`, 14, summaryY + 20);

    doc.save("Monthly_Report.pdf");
  };

  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("/service-worker.js")
        .then(() => console.log("Service Worker registered"))
        .catch((err) => console.log("SW registration failed", err));
    }
  }, []);

  return (
    <div className="p-6 grid gap-6">
      <h1 className="text-2xl font-bold">🏢 Building Committee Manager</h1>

      <Card>
        <CardContent className="p-4">
          <h2 className="text-xl font-semibold mb-2">Residents</h2>
          <div className="flex gap-2 mb-2">
            <Input placeholder="Name" value={residentName} onChange={(e) => setResidentName(e.target.value)} />
            <Input placeholder="Apartment" value={apartment} onChange={(e) => setApartment(e.target.value)} />
            <Input placeholder="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} />
            <Button onClick={addResident}>Add</Button>
          </div>
          <ul className="list-disc pl-5">
            {residents.map((r, i) => (
              <li key={i}>{r.apartment} - {r.name} ({r.phone})</li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-4">
          <h2 className="text
