import { cardData } from "./CardDATA";
import Card from "react-bootstrap/Card";

export default function Cards() {
  return (
    <>
      <div className="flex flex-col container mt-10 gap-x-6 gap-y-8 md:grid grid-cols-2 md:justify-items-center lg:grid-cols-2 xl:grid-cols-3">
        {cardData.map((dynamicdata) => {
          return (
            <Card className="flex flex-col md:flex-row md:gap-1 lg:gap-6 xl:gap-2 md:rounded-tl-3xl rounded-md">
              <Card.Img
                src={dynamicdata.img}
                className="w-full md:w-1/2  md:rounded-tl-3xl"
              />
              <Card.Body className="p-1 flex flex-col justify-between w-full md:w-3/5">
                <div>
                  <Card.Title className="text-sm ">
                    {dynamicdata.title}
                  </Card.Title>
                  <Card.Text className="text-gray-600 font-bold md:text-xs md:w-48">
                    {dynamicdata.body}
                  </Card.Text>
                </div>
                <div>
                  <p className="text-sm text-gray-400">{dynamicdata.date}</p>
                </div>
              </Card.Body>
            </Card>
          );
        })}
      </div>
    </>
  );
}
