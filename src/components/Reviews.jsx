import { Component } from "react";
import Section from "./Section";

class Reviews extends Component {
    state = {
        good: 0,
        neutral: 0,
        bad: 0
    }

    addReview(review_flavour_num) {
        let review_flavour = Object.keys(this.state)[review_flavour_num];
        this.setState(Object.fromEntries([
            [review_flavour, this.state[review_flavour] + 1]
        ]))
    }

    countTotalFeedback() {
        return this.state.good + this.state.neutral + this.state.bad;
    }

    countPositiveFeedbackPercentage() {
        return Math.round(this.state.good / this.countTotalFeedback() * 100);
    }

    render() {
        return(
            <>
                <Section title={"Please leave feedback"}>
                    <button onClick={() => this.addReview(0)}>Good</button>
                    <button onClick={() => this.addReview(1)}>Neutral</button>
                    <button onClick={() => this.addReview(2)}>Bad</button>
                </Section>
                <Section title={"Statistics"}>
                    {this.countTotalFeedback() <= 0 ? "There is no feedback" : (<><p>Good: {this.state.good}</p>
                    <p>Neutral: {this.state.neutral}</p>
                    <p>Bad: {this.state.bad}</p>
                    <p>Total: {this.countTotalFeedback()}</p>
                    <p>Positive feedback: {this.countPositiveFeedbackPercentage()}%</p></>)}
                </Section>
            </>
        )
    }
}

export default Reviews;