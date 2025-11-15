import { cn } from "@/lib/utils";
import { Card, CardContent, CardFooter, CardHeader } from "../ui/card";
import { CheckIcon } from "lucide-react";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";

interface PricingCardProps {
  price: number;
  type: string;
  features: string[];
  isPopular: boolean;
}

export default function PricingCard(props: PricingCardProps) {
  return (
    <Card
      className={cn(
        props.isPopular ? "border-4 border-primary relative" : "",
        "hover:scale-105 transition-all duration-300 w-90"
      )}
    >
      {props.isPopular && (
        <Badge className="absolute -top-3 right-3 bg-primary z-10">
          popular
        </Badge>
      )}
      <CardHeader className="text-center">
        <h1 className="font-medium text-lg">{props.type}</h1>
        <h2 className="font-medium text-3xl">R$ {props.price}/mês</h2>
      </CardHeader>
      <CardContent className="flex flex-col gap-2 items-center justify-center">
        {props.features.map((feature, idx) => (
          <div key={idx} className="flex flex-row gap-2 items-center">
            <CheckIcon />
            {feature}
          </div>
        ))}
      </CardContent>
      <CardFooter className="flex items-center justify-center">
        <Button className="cursor-pointer">escolher plano</Button>
      </CardFooter>
    </Card>
  );
}
