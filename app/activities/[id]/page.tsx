import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft, MessageCircle } from "lucide-react";
import { Topbar } from "@/components/shell/topbar";
import { LastWorkoutCard } from "@/components/dashboard/last-workout-card";
import { Button } from "@/components/ui/button";
import { ACTIVITIES, ATHLETE } from "@/lib/mock-data";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function ActivityDetailPage({ params }: Props) {
  const { id } = await params;
  const activity = ACTIVITIES.find((a) => a.id === id);
  if (!activity) notFound();

  return (
    <>
      <Topbar
        title={activity.title}
        subtitle={new Date(activity.start_time).toLocaleString(undefined, {
          weekday: "long",
          month: "long",
          day: "numeric",
          hour: "numeric",
          minute: "2-digit",
        })}
        rightSlot={
          <>
            <Button asChild variant="ghost" size="sm">
              <Link href="/activities">
                <ChevronLeft className="size-3.5" /> Back
              </Link>
            </Button>
            <Button asChild variant="primary" size="sm">
              <Link href="/coach">
                <MessageCircle className="size-3.5" /> Send to coach
              </Link>
            </Button>
          </>
        }
      />
      <div className="px-6 lg:px-10 py-6 lg:py-8">
        <div className="grid grid-cols-12 gap-5">
          <LastWorkoutCard activity={activity} units={ATHLETE.units} />
        </div>
      </div>
    </>
  );
}
