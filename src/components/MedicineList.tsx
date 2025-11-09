import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Pill, Clock, Trash2, Edit } from "lucide-react";
import { format } from "date-fns";

interface Medicine {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  time: string;
  days_of_week: string[];
  notes: string | null;
  active: boolean;
}

export const MedicineList = () => {
  const [medicines, setMedicines] = useState<Medicine[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  const fetchMedicines = async () => {
    const { data, error } = await supabase
      .from("medicines")
      .select("*")
      .eq("active", true)
      .order("time", { ascending: true });

    if (error) {
      toast({
        variant: "destructive",
        title: "Error loading medicines",
        description: error.message,
      });
    } else {
      setMedicines(data || []);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchMedicines();

    // Subscribe to realtime changes
    const channel = supabase
      .channel("medicines-changes")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "medicines",
        },
        () => {
          fetchMedicines();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const handleDelete = async (id: string) => {
    const { error } = await supabase
      .from("medicines")
      .update({ active: false })
      .eq("id", id);

    if (error) {
      toast({
        variant: "destructive",
        title: "Error deleting medicine",
        description: error.message,
      });
    } else {
      toast({
        title: "Medicine removed",
        description: "The medicine has been removed from your list.",
      });
    }
  };

  const getDayAbbreviation = (day: string) => {
    const days: { [key: string]: string } = {
      monday: "Mon",
      tuesday: "Tue",
      wednesday: "Wed",
      thursday: "Thu",
      friday: "Fri",
      saturday: "Sat",
      sunday: "Sun",
    };
    return days[day.toLowerCase()] || day;
  };

  if (loading) {
    return <div className="text-center py-8 text-muted-foreground">Loading medicines...</div>;
  }

  if (medicines.length === 0) {
    return (
      <Card className="bg-card/50 backdrop-blur-sm">
        <CardContent className="py-12 text-center">
          <Pill className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
          <p className="text-lg text-muted-foreground">No medicines added yet</p>
          <p className="text-sm text-muted-foreground mt-2">
            Click "Add Medicine" to create your first reminder
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {medicines.map((medicine) => (
        <Card key={medicine.id} className="bg-card shadow-card hover:shadow-soft transition-shadow">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Pill className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <CardTitle className="text-lg">{medicine.name}</CardTitle>
                  <CardDescription>{medicine.dosage}</CardDescription>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center gap-2 text-sm">
              <Clock className="w-4 h-4 text-muted-foreground" />
              <span className="font-medium">{medicine.time}</span>
              <Badge variant="secondary">{medicine.frequency}</Badge>
            </div>
            
            <div className="flex flex-wrap gap-1">
              {medicine.days_of_week.map((day) => (
                <Badge key={day} variant="outline" className="text-xs">
                  {getDayAbbreviation(day)}
                </Badge>
              ))}
            </div>

            {medicine.notes && (
              <p className="text-sm text-muted-foreground">{medicine.notes}</p>
            )}

            <div className="flex gap-2 pt-2">
              <Button
                variant="destructive"
                size="sm"
                onClick={() => handleDelete(medicine.id)}
                className="flex-1"
              >
                <Trash2 className="w-4 h-4 mr-1" />
                Remove
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};