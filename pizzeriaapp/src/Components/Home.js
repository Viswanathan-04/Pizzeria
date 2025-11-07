function Home() {
    const content = [
        ["We believe in good. We launched Fresh Pan Pizza Best Excuse Awards on our Facebook fan page. Fans were given situations where they had to come up with wacky and fun excuses. The person with the best excuse won the Best Excuse Badge and won Pizzeria's vouchers. Their enthusiastic response proved that Pizzeria's Fresh Pan Pizza is the Tastiest Pan Pizza. Ever!", "Ever since we launched the Tastiest Pan Pizza, ever, people have not been able to resist the softest, cheesiest, crunchiest, butteriest Domino's Fresh Pan Pizza. They have been leaving the stage in the middle of a performance and even finding excuses to be disqualified in a football match.", "We launched Fresh Pan Pizza Best Excuse Awards on our Facebook fan page. Fans were given situations where they had to come up with wacky and fun excuses. The person with the best excuse won the Best Excuse Badge and won Domino's vouchers. Their enthusiastic response proved that Pizzeria's Fresh Pan Pizza is the Tastiest Pan Pizza. Ever!"],
        "We're ruthless about goodness. We have no qualms about tearing up a day-old lettuce leaf (straight from the farm), or steaming a baby (carrot). Cut. Cut. Chop Chop. Steam. Steam. Stir Stir. While they're still young and fresh - that's our motto. It makes the kitchen a better place.",
        "They make sauces sing and salads dance. They create magic with skill, knowledge, passion, and stirring spoons (among other things). They make goodness so good, it doesn't know what to do with itself. We do though. We send it to you."
    ]

    return (
        <div className="container-md">
            <div className="row">
                <p className="row-md h2 text-center pt-3">Our Story</p>
                {
                    content[0].map((text, index) => (
                        <p key={index} className="text-justify paragraph">{text}</p>
                    ))
                }
            </div>
            <div className="row">
                <img src="https://www.shutterstock.com/shutterstock/photos/2502421963/display_1500/stock-photo-tasty-vegetable-pizza-and-cooking-ingredients-tomatoes-and-basil-on-wooden-background-top-view-2502421963.jpg" alt="Pizza Ingredients"  className="col-md-6"></img>
                <div className="col-md-6 text-justify paragraph col-md-6 my-auto mx-auto">
                    <p className="h2">Ingredients</p>
                    <p className="text-justify paragraph">{content[1]}</p>
                </div>
            </div>
            <div className="row">
                <div className="col-md-6 text-justify paragraph col-md-6 my-auto mx-auto">
                    <p className="h2">Our Chefs</p>
                    <p className="text-justify paragraph">{content[2]}</p>
                </div>
                <img src="https://www.shutterstock.com/image-photo/female-chef-kitchen-600w-437116033.jpg" alt="Pizza Ingredients"  className="col-md-6"></img>
            </div>
            <div className="row">
                <img src="https://www.shutterstock.com/shutterstock/photos/669255388/display_1500/stock-photo-vintage-analog-kitchen-countdown-timer-with-classical-clock-face-and-red-remaining-time-display-669255388.jpg" alt="Pizza Ingredients"  className="col-md-6"></img>
                <div className="col-md-6 text-justify paragraph col-md-6 my-auto mx-auto">
                    <p className="h2">45 min delivery</p>
                </div>
            </div>
        </div>
    );
}

export default Home;