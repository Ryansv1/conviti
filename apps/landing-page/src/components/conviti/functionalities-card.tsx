import { Card, CardContent, CardHeader } from "../ui/card";

interface FunctionalitiesCard {
  icon: React.ReactNode;
  description: string;
  label: string;
}

export default function FunctionalitiesCard(props: FunctionalitiesCard) {
  return (
    <Card className="rounded-lg p-4 border-none ring-2 ring-secondary hover:scale-105 transition-all duration-300 hover:shadow-lg hover:ring-4">
      <CardHeader className="flex flex-col gap-2 items-center justify-center">
        <div className="bg-secondary text-background h-20 w-20 rounded-full p-2 flex items-center justify-center">
          {props.icon}
        </div>
        <h1 className="text-lg font-medium">{props.label}</h1>
      </CardHeader>
      <CardContent className="text-md font-light text-center">
        <p>{props.description}</p>
      </CardContent>
    </Card>
  );
}
