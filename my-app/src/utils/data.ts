export interface GalleryItem {
  id: string;
  img: string;
  title: string;
  author: string;
  description: string;
  rows?: number;
  cols?: number;
  featured?: boolean;
  order: number;
}

export const itemData: GalleryItem[] = [
  {
    id: "1",
    order: 0,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRg7pX3DjI8bH3yhBqFPmv59v-V9RP3lhdw_kKfbZB5bg&s=10",
    title: "Breakfast",
    description: "test test",
    author: "@sepijego",
    rows: 2,
    cols: 2,
    featured: true,
  },
  {
    id: "2",
    order: 0,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS04SQtGqoj7x1Ug1j1G6hiSpsILzI_2hk3kqSA9bPHAg&s=10",
    title: "Burger",
    author: "@bobakarolina",
    description: "test test",
  },
  {
    id: "3",
    order: 0,
    img: "https://stg.nyip.edu/media/zoo/images/6-cameras-for-new-photographers_0942096857216f4144e5624dc2d78b8b.png",
    title: "Camera",
    author: "@brunesco",
    description: "test test",
  },
  {
    id: "4",
    order: 0,
    img: "https://images.production.immediate.co.uk/volatile/sites/30/2020/08/flat-white-3402c4f.jpg?quality=90&resize=500,454",
    title: "Coffee",
    author: "@nolanissac",
    cols: 2,
    description: "test test",
  },
  {
    id: "5",
    order: 0,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQ5QW9BnQ0AgDhEWthOdPhYG839z3fkmJhIuXO-_mXuA&s=10",
    title: "Hats",
    author: "@hjrc33",
    cols: 2,
    description: "test test",
  },
  {
    id: "6",
    order: 0,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_CdESNrp3tzhH0TZsPOLzgQJcDgLntpQy2sod3fZ5Rw&s=10",
    title: "Honey",
    author: "@arwinneil",
    rows: 2,
    cols: 2,
    featured: true,
    description: "test test",
  },
  {
    id: "7",
    order: 0,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ__2nHuA91LxKw9xYJHC7aD-vyNkeirHALf_rZALksvw&s",
    title: "Basketball",
    author: "@tjdragotta",
    description: "test test",
  },
  {
    id: "8",
    order: 0,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfzVdSpyCBzlRvEqqC4Oet_0ctXDk4YtovWhRcXDmBEg&s=10",
    title: "Fern",
    author: "@katie_wasserman",
    description: "test test",
  },
  {
    id: "9",
    order: 0,
    img: "https://cdn.britannica.com/90/236590-050-27422B8D/Close-up-of-mushroom-growing-on-field.jpg",
    title: "Mushrooms",
    author: "@silverdalex",
    rows: 2,
    cols: 2,
    description: "test test",
  },
  {
    id: "10",
    order: 0,
    img: "https://static.vecteezy.com/system/resources/thumbnails/072/908/359/small/fresh-tomatoes-garlic-and-basil-on-a-wooden-cutting-board-free-photo.jpeg",
    title: "Tomato basil",
    author: "@shelleypauls",
    description: "test test",
  },
  {
    id: "11",
    order: 0,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBp5SLWiTihzkIObY3Zmej9saCjf8V6M3eY66b7u2OnQ&s=10",
    title: "Sea star",
    author: "@peterlaster",
    description: "test test",
  },
  {
    id: "12",
    order: 0,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDHIeI8xSogbHg4AcfDagyJQcOigoTbjN8Jo-L_OM7sw&s=10",
    title: "Bike",
    author: "@southside_customs",
    cols: 2,
    description: "test test",
  },
];
