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
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const formData = z.object({
  name: z.string(),
  phone: z.string(),
  email: z.email(),
  service: z
    .enum([
      "Harmonização Facial",
      "Harmonização Íntima Feminina",
      "Harmonização Íntima Masculina",
      "Harmonização Glútea",
      "SPA",
      "Coworking",
    ])
    .optional(),
  message: z.string().optional(),
});

type FormData = z.infer<typeof formData>;

const Contact = () => {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(formData),
  });
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const onSubmit = async (data: FormData) => {
    try {
      setIsLoading(true);
      const bodyObject = {
        name: data.name,
        contato: data.phone,
        email: data.email,
        crmId: "1758747466519x808625122248228900",
        companyId: "1754922884097x815442360140824600",
        statusCrmId: "1758747467005x767616725312570100",
      };
      const response = await fetch(
        "https://nasago.bubbleapps.io/api/1.1/wf/create_lead",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(bodyObject),
        }
      );

      if (response.ok) {
        toast({
          title: "Sucesso",
          description:
            "Entraremos em contato em breve para agendar sua consulta.",
        });
      }
    } catch (error) {
      console.log(error);
      toast({
        title: "Error",
        description: "Algo deu errado! Tenta mais tarde novamente.",
      });
    } finally {
      setIsLoading(false);
    }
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

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">
                      Nome Completo *
                    </label>
                    <Input
                      {...register("name")}
                      placeholder="Seu nome completo"
                      required
                      className="rounded-xl"
                    />
                    {errors.name?.message && (
                      <span> {errors.name.message} </span>
                    )}
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">
                      Telefone *
                    </label>
                    <Input
                      {...register("phone")}
                      placeholder="(11) 99999-9999"
                      required
                      className="rounded-xl"
                    />
                    {errors.phone?.message && (
                      <span> {errors.phone.message} </span>
                    )}
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    E-mail *
                  </label>
                  <Input
                    type="email"
                    {...register("email")}
                    placeholder="seu@email.com"
                    required
                    className="rounded-xl"
                  />
                  {errors.email?.message && (
                    <span> {errors.email.message} </span>
                  )}
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    Serviço de Interesse
                  </label>
                  <Controller
                    name="service"
                    control={control}
                    render={({ field }) => (
                      <Select
                        onValueChange={field.onChange}
                        value={field.value}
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
                    )}
                  />
                  {errors.service?.message && (
                    <span className="text-red-500 text-sm">
                      {errors.service.message}
                    </span>
                  )}
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    Mensagem
                  </label>
                  <Textarea
                    {...register("message")}
                    placeholder="Conte-nos mais sobre suas necessidades..."
                    rows={4}
                    className="rounded-xl"
                  />
                  {errors.message?.message && (
                    <span> {errors.message.message} </span>
                  )}
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full"
                  disabled={isLoading}
                >
                  {isLoading ? "Enviando..." : "Enviar Solicitação"}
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
