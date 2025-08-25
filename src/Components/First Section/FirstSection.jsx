import cardImg from "../../assets/First SectionIMG/card.png";

export default function FirstSection() {
  return (
    <>
      <section className="section mt-7">
        {/* Latest News */}
        <div className="latest-news container">
          <h1 className="text-3xl">Latest News</h1>
        </div>

        {/* First Info */}
        <div className="for-card-&-finance-advicer container md:flex md:items-start md:gap-8">
          {/* Img */}
          <div className="img mt-5 md:flex-1">
            <img
              className="rounded-tl-xl w-full max-w-full xl:max-w-lg mx-auto"
              src={cardImg}
              alt=""
            />
          </div>

          {/* Info of Side Img */}
          <div className="info p-2 md:flex-1 flex flex-col mt-5 md:mt-0">
            <h6 className="text-gray-400 lg:text-xl">FINANCE ADVICER</h6>
            <h1 className="font-bold md:text-base mt-5 lg:text-4xl lg:w-auto">
              Barely half of banks' own employees would recommend their
              international payment services to customers
            </h1>
            <h6 className="font-bold mt-6">Sajad Danish • Sep2025</h6>
          </div>
        </div>
      </section>
    </>
  );
}
