import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/use-toast";
import { Upload, Download, Edit3, FileText, CheckCircle2, XCircle, ClipboardList, ShoppingCart, Receipt, Wallet, Box, Users } from "lucide-react";
import { useState } from "react";

type Props = { context?: string };

const formats = ["CSV", "JSON", "XLSX", "XML", "PDF", "DOCX", "TXT", "Image"];

const ActionPanel = ({ context = "Module" }: Props) => {
  const [open, setOpen] = useState(false);
  const [importFormat, setImportFormat] = useState("CSV");
  const [exportFormat, setExportFormat] = useState("CSV");
  const [textValue, setTextValue] = useState("");

  const announce = (label: string) => {
    toast({
      title: "Coming soon",
      description: `${label} · ${context}`,
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm">Actions</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Actions</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-2">
            <Button variant="outline" onClick={() => announce("Add Data")}><ClipboardList className="h-4 w-4" />Add Data</Button>
            <Button variant="outline" onClick={() => announce("Edit Data")}><Edit3 className="h-4 w-4" />Edit Data</Button>
            <Button variant="outline" onClick={() => announce("Text Input")}><FileText className="h-4 w-4" />Text Input</Button>
            <Button variant="outline" onClick={() => announce("Approve")}><CheckCircle2 className="h-4 w-4" />Approve</Button>
            <Button variant="outline" onClick={() => announce("Reject")}><XCircle className="h-4 w-4" />Reject</Button>
            <Button variant="outline" onClick={() => announce("Assign")}><Users className="h-4 w-4" />Assign</Button>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <div className="mb-1 text-xs text-muted-foreground">Import</div>
              <div className="flex items-center gap-2">
                <Select value={importFormat} onValueChange={(v) => setImportFormat(v)}>
                  <SelectTrigger className="w-[140px]">
                    <SelectValue placeholder="Format" />
                  </SelectTrigger>
                  <SelectContent>
                    {formats.map((f) => <SelectItem key={f} value={f}>{f}</SelectItem>)}
                  </SelectContent>
                </Select>
                <Button onClick={() => announce(`Import ${importFormat}`)}><Upload className="h-4 w-4" />Import</Button>
              </div>
            </div>
            <div>
              <div className="mb-1 text-xs text-muted-foreground">Export</div>
              <div className="flex items-center gap-2">
                <Select value={exportFormat} onValueChange={(v) => setExportFormat(v)}>
                  <SelectTrigger className="w-[140px]">
                    <SelectValue placeholder="Format" />
                  </SelectTrigger>
                  <SelectContent>
                    {formats.map((f) => <SelectItem key={f} value={f}>{f}</SelectItem>)}
                  </SelectContent>
                </Select>
                <Button onClick={() => announce(`Export ${exportFormat}`)}><Download className="h-4 w-4" />Export</Button>
              </div>
            </div>
          </div>

          <div>
            <div className="mb-1 text-xs text-muted-foreground">Quick Text</div>
            <div className="flex items-center gap-2">
              <Input value={textValue} onChange={(e) => setTextValue(e.target.value)} placeholder="Type here" />
              <Button variant="secondary" onClick={() => announce(`Text: ${textValue || "…"}`)}>Submit</Button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Button variant="ghost" onClick={() => announce("Waiter · Take Order")}><ClipboardList className="h-4 w-4" />Waiter · Take Order</Button>
            <Button variant="ghost" onClick={() => announce("Waiter · Serve Order")}><ClipboardList className="h-4 w-4" />Waiter · Serve Order</Button>
            <Button variant="ghost" onClick={() => announce("Chef · Start Prep")}><ShoppingCart className="h-4 w-4" />Chef · Start Prep</Button>
            <Button variant="ghost" onClick={() => announce("Chef · Mark Ready")}><ShoppingCart className="h-4 w-4" />Chef · Mark Ready</Button>
            <Button variant="ghost" onClick={() => announce("Inventory · Stock Count")}><Box className="h-4 w-4" />Inventory · Stock Count</Button>
            <Button variant="ghost" onClick={() => announce("Inventory · Purchase Order")}><Box className="h-4 w-4" />Inventory · Purchase Order</Button>
            <Button variant="ghost" onClick={() => announce("Finance · Invoice")}><Receipt className="h-4 w-4" />Finance · Invoice</Button>
            <Button variant="ghost" onClick={() => announce("Finance · Receipt")}><Receipt className="h-4 w-4" />Finance · Receipt</Button>
            <Button variant="ghost" onClick={() => announce("Finance · Payroll")}><Wallet className="h-4 w-4" />Finance · Payroll</Button>
            <Button variant="ghost" onClick={() => announce("Finance · Reconcile")}><Wallet className="h-4 w-4" />Finance · Reconcile</Button>
          </div>
        </div>
        <DialogFooter>
          <Button variant="secondary" onClick={() => setOpen(false)}>Close</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ActionPanel;
