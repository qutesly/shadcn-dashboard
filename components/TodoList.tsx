import React from "react";
import { ScrollArea } from "./ui/scroll-area";
import { Card } from "./ui/card";
import { Checkbox } from "./ui/checkbox";

const TodoList = () => {
  return (
    <div>
      Calender
      {/* LIST */}
      <ScrollArea className="max-h-80 mt-4 overflow-y-auto">
        <Card className="p-4">
          <div className="flex items-center gap-4">
            <Checkbox id="item1" checked />
            <label htmlFor="item1" className="text-sm text-muted-foreground">
              Lorem ipsum dolor sit amet consectetur
            </label>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-4">
            <Checkbox id="item1" />
            <label htmlFor="item1" className="text-sm text-muted-foreground">
              Lorem ipsum dolor sit amet consectetur
            </label>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-4">
            <Checkbox id="item1" />
            <label htmlFor="item1" className="text-sm text-muted-foreground">
              Lorem ipsum dolor sit amet consectetur
            </label>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-4">
            <Checkbox id="item1" checked />
            <label htmlFor="item1" className="text-sm text-muted-foreground">
              Lorem ipsum dolor sit amet consectetur
            </label>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-4">
            <Checkbox id="item1" />
            <label htmlFor="item1" className="text-sm text-muted-foreground">
              Lorem ipsum dolor sit amet consectetur
            </label>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-4">
            <Checkbox id="item1" />
            <label htmlFor="item1" className="text-sm text-muted-foreground">
              Lorem ipsum dolor sit amet consectetur
            </label>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-4">
            <Checkbox id="item1" />
            <label htmlFor="item1" className="text-sm text-muted-foreground">
              Lorem ipsum dolor sit amet consectetur
            </label>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-4">
            <Checkbox id="item1" checked />
            <label htmlFor="item1" className="text-sm text-muted-foreground">
              Lorem ipsum dolor sit amet consectetur
            </label>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-4">
            <Checkbox id="item1" checked />
            <label htmlFor="item1" className="text-sm text-muted-foreground">
              Lorem ipsum dolor sit amet consectetur
            </label>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-4">
            <Checkbox id="item1" checked />
            <label htmlFor="item1" className="text-sm text-muted-foreground">
              Lorem ipsum dolor sit amet consectetur
            </label>
          </div>
        </Card>
      </ScrollArea>
    </div>
  );
};

export default TodoList;
