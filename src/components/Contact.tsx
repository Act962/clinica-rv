import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Instagram,
  MessageCircle,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the form data to your backend
    toast({
      title: "Mensagem enviada!",
      description: "Entraremos em contato em breve para agendar sua consulta.",
    });
    setFormData({ name: "", phone: "", email: "", service: "", message: "" });
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "Telefone",
      info: "(92) 9604-0622",
      link: "tel:+559296040622",
    },
    {
      icon: MessageCircle,
      title: "WhatsApp",
      info: "(92) 9604-0622",
      link: "https://wa.me/559296040622",
    },
    {
      icon: Mail,
      title: "E-mail",
      info: "contato@clinicarv.com.br",
      link: "mailto:contato@clinicarv.com.br",
    },
    {
      icon: MapPin,
      title: "Endereço",
      info: "Av. Paulista, 1000 - São Paulo, SP",
      link: "https://maps.google.com",
    },
  ];

  const services = [
    "Harmonização Facial",
    "Harmonização Íntima Feminina",
    "Harmonização Íntima Masculina",
    "Harmonização Glútea",
    "SPA",
    "Coworking",
  ];

  return (
    <section
      id="contact"
      className="section-padding bg-gradient-to-b from-background to-muted/30"
    >
      <div className="container px-4 mx-auto">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-primary mb-6">
            Agende sua Consulta
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Entre em contato conosco e descubra como podemos ajudar você a
            alcançar seus objetivos estéticos com segurança e profissionalismo.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <div className="animate-fade-in">
            <Card className="card-elegant">
              <h3 className="text-2xl font-playfair font-semibold text-primary mb-6">
                Solicite um Orçamento
              </h3>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">
                      Nome Completo *
                    </label>
                    <Input
                      value={formData.name}
                      onChange={(e) =>
                        handleInputChange("name", e.target.value)
                      }
                      placeholder="Seu nome completo"
                      required
                      className="rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">
                      Telefone *
                    </label>
                    <Input
                      value={formData.phone}
                      onChange={(e) =>
                        handleInputChange("phone", e.target.value)
                      }
                      placeholder="(11) 99999-9999"
                      required
                      className="rounded-xl"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    E-mail *
                  </label>
                  <Input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    placeholder="seu@email.com"
                    required
                    className="rounded-xl"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    Serviço de Interesse
                  </label>
                  <Select
                    value={formData.service}
                    onValueChange={(value) =>
                      handleInputChange("service", value)
                    }
                  >
                    <SelectTrigger className="rounded-xl">
                      <SelectValue placeholder="Selecione um serviço" />
                    </SelectTrigger>
                    <SelectContent>
                      {services.map((service) => (
                        <SelectItem
                          key={service}
                          value={service}
                          className="hover:!text-white cursor-pointer"
                        >
                          {service}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    Mensagem
                  </label>
                  <Textarea
                    value={formData.message}
                    onChange={(e) =>
                      handleInputChange("message", e.target.value)
                    }
                    placeholder="Conte-nos mais sobre suas necessidades..."
                    rows={4}
                    className="rounded-xl"
                  />
                </div>

                <Button type="submit" size="lg" className="w-full">
                  Enviar Solicitação
                </Button>
              </form>
            </Card>
          </div>

          {/* Contact Information */}
          <div className="space-y-8 animate-slide-in-right">
            {/* Contact Details */}
            <div className="grid gap-4">
              {contactInfo.map((item, index) => (
                <Card
                  key={index}
                  className="p-6 hover:scale-105 transition-all duration-300"
                >
                  <a
                    href={item.link}
                    className="flex items-center space-x-4 group"
                  >
                    <div className="p-3 bg-primary/10 rounded-full group-hover:bg-primary/20 transition-colors">
                      <item.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-primary">
                        {item.title}
                      </h4>
                      <p className="text-muted-foreground">{item.info}</p>
                    </div>
                  </a>
                </Card>
              ))}
            </div>

            {/* Opening Hours */}
            <Card className="card-elegant">
              <div className="flex items-center space-x-3 mb-4">
                <Clock className="h-6 w-6 text-primary" />
                <h3 className="text-xl font-playfair font-semibold text-primary">
                  Horário de Funcionamento
                </h3>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-foreground">Segunda a Sexta</span>
                  <span className="text-muted-foreground">08:00 - 18:00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-foreground">Sábado</span>
                  <span className="text-muted-foreground">08:00 - 16:00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-foreground">Domingo</span>
                  <span className="text-muted-foreground">Fechado</span>
                </div>
              </div>
            </Card>

            {/* Social Media */}
            <Card className="card-elegant">
              <h3 className="text-xl font-playfair font-semibold text-primary mb-4">
                Siga-nos nas Redes Sociais
              </h3>
              <div className="flex space-x-4">
                <a
                  href="https://instagram.com/clinicarv"
                  className="p-3 bg-primary/10 rounded-full hover:bg-primary/20 transition-colors group"
                >
                  <Instagram className="h-6 w-6 text-primary group-hover:scale-110 transition-transform" />
                </a>
                <a
                  href="https://wa.me/5511999999999"
                  className="p-3 bg-primary/10 rounded-full hover:bg-primary/20 transition-colors group"
                >
                  <MessageCircle className="h-6 w-6 text-primary group-hover:scale-110 transition-transform" />
                </a>
              </div>
              <p className="text-sm text-muted-foreground mt-4">
                Acompanhe nossas novidades, dicas de beleza e resultados dos
                nossos tratamentos.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
