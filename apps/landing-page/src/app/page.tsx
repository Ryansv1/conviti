import FunctionalitiesCard from "@/components/conviti/functionalities-card";
import PricingCard from "@/components/conviti/pricing";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuContent,
  NavigationMenuLink,
} from "@/components/ui/navigation-menu";
import { Separator } from "@/components/ui/separator";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  GiftIcon,
  MailIcon,
  MapPinCheckIcon,
  Menu,
  PaletteIcon,
  PlusCircleIcon,
  Share2Icon,
  UserCheck2Icon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default async function Home() {
  const navLinks = [
    { href: "/funcionalidades", label: "funcionalidades" },
    { href: "/precos", label: "planos" },
    { href: "/fale-conosco", label: "fale conosco" },
  ];

  const functionalities = [
    {
      icon: <PlusCircleIcon />,
      label: "criação de eventos",
      description:
        "crie eventos personalizados para qualuquer ocasião com apenas alguns cliques",
    },
    {
      icon: <MapPinCheckIcon />,
      label: "registro de local",
      description:
        "adicione o local do seu evento e facilite a chegada de seus convidados",
    },
    {
      icon: <UserCheck2Icon />,
      label: "confirmação de presença",
      description:
        "saiba quem vai ao seu evento de maneira simples e eficiente",
    },
    {
      icon: <GiftIcon />,
      label: "lista de presentes",
      description:
        "crie e gerencie sua lista de presentes de forma integrada ao seu convite",
    },
    {
      icon: <PaletteIcon />,
      label: "design personalizável",
      description:
        "escolha entre diversos templates e personalize seu convite para ficar com a sua cara",
    },
    {
      icon: <Share2Icon />,
      label: "compartilhamento fácil",
      description:
        "compartilhe seu convite digitalmente por whatsapp, email ou redes sociais.",
    },
  ];

  const plans = [
    {
      price: 0,
      isPopular: false,
      type: "gratuito",
      features: [
        "até 1 evento",
        "até 10 convidados",
        "funcionalidades básicas",
      ],
    },
    {
      price: 19,
      isPopular: true,
      type: "básico",
      features: [
        "eventos ilimitados",
        "convidados ilimitados",
        "lista de presentes",
        "suporte prioritário",
      ],
    },

    {
      price: 49,
      isPopular: false,
      type: "completo",
      features: [
        "tudo do plano básico",
        "sem a marca conviti",
        "acesso a funcionalidades exclusivas",
      ],
    },
  ];
  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-20 items-center justify-between">
          {/* 1. Logo como Link para a Home */}
          <Link href="/" className="flex items-center">
            <Image
              src="/conviti.png"
              alt="Logotipo Conviti"
              width={500} // Use a largura real da sua imagem
              height={500} // Use a altura real da sua imagem
              className="h-45 w-auto" // Controla o tamanho visual com Tailwind
            />
          </Link>

          {/* 2. Navegação para Desktop (esconde em telas menores) */}
          <nav className="hidden md:flex">
            <NavigationMenu>
              <NavigationMenuList>
                {navLinks.map((link) => (
                  <NavigationMenuItem key={link.href}>
                    <Link href={link.href} passHref>
                      <NavigationMenuLink>{link.label}</NavigationMenuLink>
                    </Link>
                  </NavigationMenuItem>
                ))}
              </NavigationMenuList>
            </NavigationMenu>
          </nav>

          {/* 3. Botão de Ação e Menu Mobile */}
          <div className="flex items-center gap-4">
            <Button className="hidden rounded-full sm:flex">
              Acessar Painel
            </Button>

            {/* Menu Mobile (só aparece em telas menores) */}
            <div className="md:hidden">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" size="icon">
                    <Menu className="h-6 w-6" />
                    <span className="sr-only">Abrir menu</span>
                  </Button>
                </SheetTrigger>
                <SheetContent side="right">
                  <div className="flex flex-col gap-4 pt-8">
                    {navLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="text-lg font-medium text-muted-foreground hover:text-foreground"
                      >
                        {link.label}
                      </Link>
                    ))}
                    <Button className="rounded-full">Acessar Painel</Button>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </header>
      <main className="container mx-auto">
        <div className="h-80 w-80 bg-primary/40 shadow-lg hidden lg:flex rounded-full absolute -z-10 right-20 -top-40  items-center justify-center text-white">
          <MailIcon className="w-40 h-40" />
        </div>
        <section
          id="hero"
          className="h-80 flex flex-col items-center justify-center text-center relative"
        >
          <h1 className="text-4xl lg:text-7xl font-fredoka-regular font-medium text-shadow-md">
            seus convites, sua história.
          </h1>
          <h2 className="text-md lg:text-lg font-fredoka-regular font-light text-clip max-w-lg my-6">
            crie e gerencie convites para todos os seus eventos importantes de
            forma simples e elegante. de casamentos a festas infantis, estamos
            aqui para você.
          </h2>
          <Button className="rounded-full cursor-pointer  ring-primary/30 hover:ring-2 transition-all duration-400">
            começar a criar
          </Button>
        </section>
        <div className="h-80 w-80 bg-primary/40 shadow-lg lg:flex hidden rounded-full absolute -z-10 left-20 -bottom-40  items-center justify-center text-white">
          <MailIcon className="w-40 h-40" />
        </div>
        <section id="funcionalidades" className="">
          <div>
            <h1 className="font-fredoka-regular font-medium text-2xl text-center">
              tudo que você precisa em um só lugar
            </h1>
            <h2 className="font-fredoka-regular font-light text-md text-center">
              funcionalidades pensadas em facilitar sua vida
            </h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
            {functionalities.map((func, idx) => (
              <FunctionalitiesCard
                key={idx}
                icon={func.icon}
                description={func.description}
                label={func.label}
              />
            ))}
          </div>
        </section>
        <section id="planos" className="my-10">
          <div>
            <h1 className="font-fredoka-regular font-medium text-2xl text-center">
              planos que se encaixam em você.
            </h1>
            <h2 className="font-fredoka-regular font-light text-md text-center">
              escolha o plano ideal para suas necessidades
            </h2>
          </div>
          <div className="flex flex-row  items-center justify-center gap-6 mt-6 flex-1">
            {plans.map((plan, idx) => (
              <PricingCard
                features={plan.features}
                isPopular={plan.isPopular}
                price={plan.price}
                type={plan.type}
                key={idx}
              />
            ))}
          </div>
        </section>
      </main>
      <footer className="bg-primary text-primary-foreground flex flex-col items-center justify-center p-4 font-light gap-4">
        <h1 className="text-lg">simplificando seus momentos especiais.</h1>
        <section
          id="social"
          className="flex flex-row gap-2 items-center font-extralight"
        >
          <a href="#">instagram</a>
          <a href="#">painel</a>
        </section>
        <h1>
          &copy; {new Date().getFullYear()} conviti. Todos os direitos
          reservados.
        </h1>
      </footer>
    </>
  );
}
