import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Pill } from "lucide-react";

interface Medicine {
  id: string;
  name: string;
  dosage: string;
  time: string;
  days_of_week: string[];
}

const DAYS = [
  { id: "monday", label: "Monday", short: "Mon" },
  { id: "tuesday", label: "Tuesday", short: "Tue" },
  { id: "wednesday", label: "Wednesday", short: "Wed" },
  { id: "thursday", label: "Thursday", short: "Thu" },
  { id: "friday", label: "Friday", short: "Fri" },
  { id: "saturday", label: "Saturday", short: "Sat" },
  { id: "sunday", label: "Sunday", short: "Sun" },
];

export const WeeklyCalendar = () => {
  const [medicines, setMedicines] = useState<Medicine[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMedicines();
  }, []);

  const fetchMedicines = async () => {
    const { data, error } = await supabase
      .from("medicines")
      .select("id, name, dosage, time, days_of_week")
      .eq("active", true)
      .order("time", { ascending: true });

    if (!error && data) {
      setMedicines(data);
    }
    setLoading(false);
  };

  const getMedicinesForDay = (dayId: string) => {
    return medicines
      .filter((med) => med.days_of_week.includes(dayId))
      .sort((a, b) => a.time.localeCompare(b.time));
  };

  if (loading) {
    return <div className="text-center py-8 text-muted-foreground">Loading calendar...</div>;
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {DAYS.map((day) => {
        const dayMedicines = getMedicinesForDay(day.id);
        
        return (
          <Card key={day.id} className="bg-card shadow-card">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center justify-between">
                <span>{day.short}</span>
                <Badge variant="secondary" className="text-xs">
                  {dayMedicines.length}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {dayMedicines.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-4">
                  No medicines
                </p>
              ) : (
                dayMedicines.map((med) => (
                  <div
                    key={med.id}
                    className="p-3 bg-accent/50 rounded-lg space-y-1"
                  >
                    <div className="flex items-center gap-2">
                      <Pill className="w-3 h-3 text-primary" />
                      <p className="text-sm font-medium">{med.name}</p>
                    </div>
                    <p className="text-xs text-muted-foreground">{med.dosage}</p>
                    <p className="text-xs font-medium text-primary">{med.time}</p>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
};