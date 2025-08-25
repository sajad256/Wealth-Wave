import { cardData } from "./secondCardsDATA";
import Card from "react-bootstrap/Card";

export default function SecondCards() {
  return (
    <>
      <div className="mt-16 flex flex-col items-center  md:grid grid-cols-2 md:justify-items-center lg:grid-cols-3">
        {cardData.map((newdata) => {
          return (
            <Card className="mt-5" style={{ width: "18rem" }}>
              <Card.Img variant="top" src={newdata.img} />
              <Card.Body>
                <Card.Title>{newdata.title}</Card.Title>
                <Card.Text className="font-bold mt-4">{newdata.text}</Card.Text>
                <cardData>{newdata.date}</cardData>
              </Card.Body>
            </Card>
          );
        })}
      </div>
    </>
  );
}
