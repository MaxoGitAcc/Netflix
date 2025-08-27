import { useState } from 'react'

function FAQItem( {question, answer }) {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <>
            <li className='py-1 mt-0.5'>
                <button onClick={() => setIsOpen(!isOpen)} className='bg-gray-900/70 hover:bg-gray-600 py-5 cursor-pointer w-full text-left'>
                    <h3 className='text-2xl font-bold ml-5 w-full'>{question}</h3>
                </button>
                {isOpen && (
                    <div className='bg-gray-900/70 mt-1 py-4'>
                        <p className='text-2xl font-bold ml-5'>{answer}</p>
                    </div>
                )}
            </li>
        </>
    )
}

const faqs =[{
    question: "What is Netflix?",
     answer: <span>
                Netflix is a streaming service that offers a wide variety of award-winning TV shows, movies, anime,<br />
                documentaries, and more on thousands of internet-connected devices. <br />
                <br />
                You can watch as much as you want, whenever you want without a single commercial – all for one 
                low monthly price. There's always something new to discover and new TV shows and movies are added every week!
            </span>
}, {
    question: "How much does Netflix cost?",
    answer: <span>
                Watch Netflix on your smartphone, tablet, Smart TV, laptop, or streaming device, all for one fixed <br />
                monthly fee. Plans range from EUR 9.39 to EUR 13.99 a month. No extra costs, no contracts.
            </span>
}, {
    question: "Where can I watch?",
    answer: <span>
                Watch anywhere, anytime. Sign in with your Netflix account to watch instantly on the web at <br />
                netflix.com from your personal computer or on any internet-connected device that offers the <br />
                Netflix app, including smart TVs, smartphones, tablets, streaming media players and game <br />
                consoles.
                <br />
                <br />
                You can also download your favorite shows with the iOS or Android app. Use downloads to watch <br />
                while you're on the go and without an internet connection. Take Netflix with you anywhere.
            </span> 
}, {
    question: "How do I cancel?",
    answer: <span>
                Netflix is flexible. There are no pesky contracts and no commitments. You can easily cancel your <br /> 
                account online in two clicks. There are no cancellation fees – start or stop your account anytime.
            </span>
}, {
    question: "What can I watch on Netflix?",
    answer: <span>
                Netflix has an extensive library of feature films, documentaries, TV shows, anime, award-winning <br />
                Netflix originals, and more. Watch as much as you want, anytime you want.
            </span>
}, {
    question: "Is netflix good for kids?",
    answer: <span>
                The Netflix Kids experience is included in your membership to give parents control while kids enjoy <br />
                family-friendly TV shows and movies in their own space. <br />
                <br />
                Kids profiles come with PIN-protected parental controls that let you restrict the maturity rating of <br />
                content kids can watch and block specific titles you don’t want kids to see.
            </span>
}, {
    question: "Why am I seen this language?",
    answer: <span>
                Your browser preferences determine the language shown here.
            </span>
}]


export function HomeAskedQ() {
    

    return (
        <section className='py-20 max-w-7xl mx-auto px-6'>
            <div className='text-3xl font-bold ml-4 mb-3'>
                <h2>Frequently Asked Questions</h2>
            </div>
            <div>
                <ul>
                    {faqs.map((faq, index) => {
                        return (
                            <FAQItem 
                                key={index}
                                question={faq.question}
                                answer={faq.answer}
                            />
                        )
                    })}
                </ul>
            </div>
        </section>
    )
}