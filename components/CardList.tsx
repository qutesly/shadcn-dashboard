import Image from "next/image";
import React from "react";
import { Card, CardContent, CardFooter, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";

const popularContent = [
  {
    id: 1,
    title: "JavaScript Tutorial",
    badge: "Coding",
    image: "/steph.jpg",
    count: "4300",
  },
  {
    id: 2,
    title: "Tech Trends 2025",
    badge: "Tech",
    image: "/steph.jpg",
    count: "3200",
  },
  {
    id: 3,
    title: "The Future of AI",
    badge: "AI",
    image: "/steph.jpg",
    count: "2400",
  },
  {
    id: 4,
    title: "React Hooks Explained",
    badge: "Coding",
    image: "/steph.jpg",
    count: "1500",
  },
  {
    id: 5,
    title: "Genrative AI Image",
    badge: "AI",
    image: "/steph.jpg",
    count: "1200",
  },
];

const latestTransactions = [
  {
    id: 1,
    title: "Subscripion Renewal",
    badge: "John Doe",
    image: "/steph.jpg",
    count: "1400",
  },
  {
    id: 2,
    title: "Payment for Services",
    badge: "Jane Smith",
    image: "/steph.jpg",
    count: "2100",
  },
  {
    id: 3,
    title: "Payment for Services",
    badge: "Jane Smith",
    image: "/steph.jpg",
    count: "2100",
  },
//   {
//     id: 3,
//     title: "Subscripion Renewal",
//     badge: "Michael Johnson",
//     image: "/steph.jpg",
//     count: "1300",
//   },
  {
    id: 4,
    title: "Payment for Services",
    badge: "Lily Adams",
    image: "/steph.jpg",
    count: "2500",
  },
  {
    id: 5,
    title: "Subscripion Renewal",
    badge: "Sam Brown",
    image: "/steph.jpg",
    count: "1700",
  },
];

const CardList = ({ title }: { title: string }) => {
  const list =
    title === "Popular Content" ? popularContent : latestTransactions;
  return (
    <div className="">
      <h1 className="text-lg font-medium mb-6">{title}</h1>
      <div className="flex flex-col gap-2">
        {list.map((item) => (
          <Card
            key={item.id}
            className="flex-row items-center justify-between gap-4 p-2"
          >
            <div className="w-10 h-10 rounded-sm relative overflow-hidden">
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover"
              />
            </div>
            <CardContent className="p-0 flex-1">
              <CardTitle className="text-sm font-medium truncate w-20">
                {item.title.slice(0, 10)}...
              </CardTitle>
              <Badge variant="outline">{item.badge}</Badge>
            </CardContent>
            <CardFooter className="text-sm p-0">{Number(item.count) / 1000}K</CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default CardList;
