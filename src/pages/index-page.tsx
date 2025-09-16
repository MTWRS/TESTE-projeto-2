import { useState } from "react";
import { Link } from "react-router";
import DemoComponent from "@/components/demo";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import Footer from "@/components/demo/footer";

const carouselItems = [
  {
    type: "image",
    src: "exit.svg",
    alt: "Imagem 1",
  },
  {
    type: "image",
    src: "World_location_map.svg.png",
    alt: "Imagem 2",
  },
  {
    type: "image",
    src: "favcoppetec.svg",
    alt: "Imagem 3",
  },
  {
    type: "youtube",
    src: "https://img.youtube.com/vi/dQw4w9WgXcQ/hqdefault.jpg",
    youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  },
];

const products = [
  { id: 1, name: "Jonathan Joestar", price: 29.99 },
  { id: 2, name: "Joseph Joestar", price: 45.5 },
  { id: 3, name: "Jotaro Kujo", price: 19.75 },
  { id: 4, name: "Josuke Higashikata", price: 89.99 },
  { id: 5, name: "Giorno Giovanna", price: 34.25 },
  { id: 6, name: "Joline Cujoh", price: 12.99 },
  { id: 7, name: "Jonny Joestar", price: 67.8 },
  { id: 8, name: "Gappy", price: 23.45 },
  { id: 9, name: "Jodio Joestar", price: 56.3 },
  { id: 10, name: "George Joestar II", price: 78.1 },
];

export default function IndexPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <DemoComponent />

      <main className="p-4 space-y-16 font-poppins">
        {/* Carousel */}
        <Carousel className="w-full max-w-md mx-auto">
          <CarouselContent>
            {carouselItems.map((item, index) => (
              <CarouselItem key={index}>
                {item.type === "youtube" ? (
                  <a
                    href={item.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img
                      src={item.src}
                      alt={item.alt}
                      className="w-full h-48 object-cover rounded-md"
                    />
                  </a>
                ) : (
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="w-full h-48 object-cover rounded-md"
                  />
                )}
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>

        <h1 className="text-4xl text-center">Pagina Teste</h1>

        <h4 className="text-2xl text-center">
          Pagina teste para testar o testamento, companheiro.
        </h4>

        <Link
          className="block w-fit underline text-blue-400 mx-auto"
          to="/about"
        >
          Ir para Login
        </Link>

        <iframe
          src="https://www.youtube.com/embed/LVMHYzVS9Y4"
          width="800"
          height="400"
          style={{ border: 0 }}
          loading="lazy"
          className="mx-auto rounded-md"
          title="YouTube Video"
        ></iframe>

        {/* Produtos barra de pesquisa */}
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-semibold text-center mb-6 text-green-600">
            Catalogo
          </h2>
          <div className="mb-6">
            <Input
              type="text"
              placeholder="Pesquisar produtos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full max-w-md mx-auto border-gray-300 focus:ring-green-600"
            />
          </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-left">ID</TableHead>
                <TableHead className="text-left">Nome do Produto</TableHead>
                <TableHead className="text-left">Preço</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <TableRow key={product.id}>
                    <TableCell>{product.id}</TableCell>
                    <TableCell>{product.name}</TableCell>
                    <TableCell>R${product.price.toFixed(2)}</TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={3} className="text-center">
                    Nenhum produto encontrado.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </main>
      <Footer />
    </div>
  );
}
