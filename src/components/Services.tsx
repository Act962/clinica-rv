import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Sparkles, Zap, Droplets, Scissors } from "lucide-react";
import facialImage from "@/assets/treatment-facial.jpg";
import bodyImage from "@/assets/treatment-body.jpg";
import laserImage from "@/assets/treatment-laser.jpg";

const Services = () => {
  const services = [
    {
      icon: Sparkles,
      title: "Harmonização Facial",
      image: facialImage,
      description:
        "Revitalize sua pele com nossos tratamentos faciais avançados, incluindo limpeza profunda, peeling químico e hidratação intensiva.",
      features: [
        "Limpeza de Pele",
        "Peeling Químico",
        "Hidratação Profunda",
        "Rejuvenescimento",
      ],
      price: "A partir de R$ 180",
    },
    {
      icon: Zap,
      title: "Harmonização Íntima",
      image: bodyImage,
      description:
        "Modele seu corpo com tecnologias não invasivas para redução de medidas, celulite e flacidez.",
      features: [
        "Criolipólise",
        "Radiofrequência",
        "Drenagem Linfática",
        "Massagem Modeladora",
      ],
      price: "A partir de R$ 250",
    },
    {
      icon: Droplets,
      title: "SPA",
      image: laserImage,
      description:
        "Tecnologia laser de última geração para depilação definitiva, rejuvenescimento e tratamento de manchas.",
      features: [
        "Depilação a Laser",
        "Fotorrejuvenescimento",
        "Remoção de Manchas",
        "Melasma",
      ],
      price: "A partir de R$ 120",
    },
  ];

  const scrollToContact = () => {
    const element = document.querySelector("#contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="services" className="section-padding bg-background">
      <div className="container px-4 mx-auto">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
            Nossos Serviços
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Oferecemos uma ampla gama de tratamentos estéticos personalizados,
            utilizando as mais avançadas tecnologias para realçar sua beleza
            natural.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <Card
              key={index}
              className="group overflow-hidden card-elegant hover:scale-105 transition-all duration-500 animate-fade-in cursor-pointer"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {/* Service Image */}
              <div className="relative h-48 overflow-hidden rounded-t-xl">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover groupp-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute bottom-4 left-4">
                  <service.icon className="h-8 w-8 text-white" />
                </div>
              </div>

              {/* Service Content */}
              <div className="p-6">
                <h3 className="text-2xl font-playfair font-semibold text-primary mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <li
                      key={featureIndex}
                      className="flex items-center text-sm"
                    >
                      <div className="w-2 h-2 bg-primary rounded-full mr-3 flex-shrink-0"></div>
                      <span className="text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Price and CTA */}
                <div className="flex items-center justify-between">
                  {/* <span className="text-lg font-semibold text-primary">
                    {service.price}
                  </span> */}
                  <Button
                    onClick={scrollToContact}
                    size="sm"
                    className=" text-sm px-4 py-2 w-full"
                  >
                    Agendar
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Additional Services */}
        <div className="bg-muted/30 rounded-2xl p-8 text-center animate-fade-in">
          <h3 className="text-3xl font-playfair font-semibold text-primary mb-4">
            Outros Tratamentos Disponíveis
          </h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Além dos serviços principais, oferecemos uma variedade de outros
            tratamentos especializados para atender todas as suas necessidades
            estéticas.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              "Harmonização Íntima feminina",
              "Harmonização Íntima masculina",
              "Harmonização Facial",
              "Harmonização Glútea",
              "SPA",
              "Coworking",
            ].map((treatment, index) => (
              <div
                key={index}
                className="bg-background rounded-lg p-3 text-sm font-medium text-foreground"
              >
                {treatment}
              </div>
            ))}
          </div>

          <Button onClick={scrollToContact} size="lg">
            Consulte Todos os Serviços
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Services;
