import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import resultsImage from "@/assets/results-showcase.jpg";

const Results = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      name: "Maria Silva",
      age: 35,
      treatment: "Harmonização Facial",
      rating: 5,
      text: "Resultado incrível! A equipe da Clínica RV é extremamente profissional e cuidadosa. Me sinto muito mais confiante após o tratamento.",
      location: "São Paulo, SP",
    },
    {
      name: "Ana Costa",
      age: 42,
      treatment: "Rejuvenescimento Facial",
      rating: 5,
      text: "Superou todas as minhas expectativas. O atendimento é personalizado e os resultados são naturais. Recomendo de olhos fechados!",
      location: "Rio de Janeiro, RJ",
    },
    {
      name: "Juliana Santos",
      age: 28,
      treatment: "Depilação a Laser",
      rating: 5,
      text: "Processo totalmente indolor e resultados fantásticos. A pele ficou lisinha e sem irritações. Valeu cada centavo investido!",
      location: "Belo Horizonte, MG",
    },
    {
      name: "Carla Mendes",
      age: 38,
      treatment: "Tratamento Corporal",
      rating: 5,
      text: "Eliminei a celulite e reduzi medidas sem cirurgia. O acompanhamento é excepcional e os profissionais são muito atenciosos.",
      location: "Brasília, DF",
    },
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  const scrollToContact = () => {
    const element = document.querySelector("#contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="results"
      className="section-padding bg-gradient-to-b from-muted/20 to-background"
    >
      <div className="container px-4 mx-auto">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-primary mb-6">
            Resultados que Transformam
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Veja como nossos tratamentos têm transformado a vida de nossos
            pacientes, proporcionando autoestima renovada e resultados naturais.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
          {/* Results Showcase */}
          <div className="animate-fade-in">
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src={resultsImage}
                alt="Resultados dos tratamentos"
                className="w-full h-[400px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6">
                <div className="bg-white/90 backdrop-blur-sm rounded-xl p-4">
                  <h3 className="font-playfair font-semibold text-primary mb-2">
                    Transformações Reais
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Nossos pacientes experimentam resultados visíveis e
                    duradouros
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Statistics */}
          <div className="space-y-8 animate-slide-in-right">
            <div className="grid grid-cols-2 gap-6">
              <Card className="text-center p-6 card-elegant">
                <div className="text-3xl font-playfair font-bold text-primary mb-2">
                  98%
                </div>
                <div className="text-sm text-muted-foreground">
                  Satisfação dos Pacientes
                </div>
              </Card>
              <Card className="text-center p-6 card-elegant">
                <div className="text-3xl font-playfair font-bold text-primary mb-2">
                  2000+
                </div>
                <div className="text-sm text-muted-foreground">
                  Tratamentos Realizados
                </div>
              </Card>
              <Card className="text-center p-6 card-elegant">
                <div className="text-3xl font-playfair font-bold text-primary mb-2">
                  95%
                </div>
                <div className="text-sm text-muted-foreground">
                  Retorno dos Clientes
                </div>
              </Card>
              <Card className="text-center p-6 card-elegant">
                <div className="text-3xl font-playfair font-bold text-primary mb-2">
                  15
                </div>
                <div className="text-sm text-muted-foreground">
                  Anos de Experiência
                </div>
              </Card>
            </div>

            <div className="bg-muted/30 rounded-xl p-6">
              <h3 className="text-xl font-playfair font-semibold text-primary mb-4">
                Garantia de Resultados
              </h3>
              <ul className="space-y-3">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                  <span className="text-foreground">
                    Acompanhamento pós-tratamento
                  </span>
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                  <span className="text-foreground">
                    Resultados progressivos e naturais
                  </span>
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                  <span className="text-foreground">
                    Suporte profissional contínuo
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Testimonials */}
        <div className="bg-muted/30 rounded-2xl p-8 animate-fade-in">
          <h3 className="text-3xl font-playfair font-semibold text-primary text-center mb-8">
            O que Nossos Pacientes Dizem
          </h3>

          <div className="relative max-w-4xl mx-auto">
            <Card className="card-elegant text-center">
              <div className="flex justify-center mb-4">
                <Quote className="h-8 w-8 text-primary" />
              </div>

              <p className="text-lg text-muted-foreground mb-6 leading-relaxed italic">
                "{testimonials[currentTestimonial].text}"
              </p>

              <div className="flex justify-center mb-4">
                {[...Array(testimonials[currentTestimonial].rating)].map(
                  (_, i) => (
                    <Star
                      key={i}
                      className="h-5 w-5 text-yellow-500 fill-current"
                    />
                  )
                )}
              </div>

              <div className="text-center">
                <h4 className="font-semibold text-primary">
                  {testimonials[currentTestimonial].name},{" "}
                  {testimonials[currentTestimonial].age} anos
                </h4>
                <p className="text-sm text-muted-foreground">
                  {testimonials[currentTestimonial].treatment} •{" "}
                  {testimonials[currentTestimonial].location}
                </p>
              </div>
            </Card>

            {/* Navigation */}
            <div className="flex justify-center items-center mt-8 space-x-4">
              <Button
                variant="outline"
                size="sm"
                onClick={prevTestimonial}
                className="rounded-full p-2"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>

              <div className="flex space-x-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentTestimonial(index)}
                    className={`w-3 h-3 rounded-full transition-colors ${
                      index === currentTestimonial
                        ? "bg-primary"
                        : "bg-muted-foreground/30"
                    }`}
                  />
                ))}
              </div>

              <Button
                variant="outline"
                size="sm"
                onClick={nextTestimonial}
                className="rounded-full p-2"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="text-center mt-8">
            <Button onClick={scrollToContact} size="lg" className="btn-premium">
              Quero Meus Resultados
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Results;
