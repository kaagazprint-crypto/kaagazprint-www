
const Process = () => {
    return (

        <div id='process' className='kp-section min-h-screen px-6 md:px-14 py-10 overflow-hidden'>
            <h2 className='text-3xl font-semibold text-white text-center'>How It Works</h2>

            <ul className="timeline timeline-snap-icon mt-4 max-md:timeline-compact timeline-vertical">
                <li>
                    <div className="timeline-middle">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="#D81B8A" className="h-5 w-5 timeline-svg"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" /></svg>
                    </div>
                    <div className="timeline-start md:text-end mb-10 p-5">
                        <time className="font-mono italic">STEP 1</time>
                        <div className="text-lg font-black text-white">Upload Document</div>
                        Upload PDF, Word or image files (.pdf, .docx, .jpg, .png). You don't need an account to start.
                    </div>
                    <hr />
                </li>
                <li>
                    <hr />
                    <div className="timeline-middle">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="#D81B8A" className="h-5 w-5 timeline-svg"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" /></svg>
                    </div>
                    <div className="timeline-end mb-10  p-5 rounded">
                        <time className="font-mono italic">Step 2</time>
                        <div className="text-lg font-black text-white">Adjust Requirements</div>
                        Pick the pages, number of copies, colour or black and white, single or double sided, and paper size. The price updates as you choose.
                    </div>
                    <hr />
                </li>
                <li>
                    <hr />
                    <div className="timeline-middle">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="#D81B8A" className="h-5 w-5 timeline-svg"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" /></svg>
                    </div>
                    <div className="timeline-start md:text-end mb-10 p-5">
                        <time className="font-mono italic">Step 3</time>
                        <div className="text-lg font-black text-white">Sign In</div>
                        When you are ready to order, sign in with your mobile number using a one-time code. Your files and choices are kept while you sign in.
                    </div>
                    <hr />
                </li>
                <li>
                    <hr />
                    <div className="timeline-middle">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="#D81B8A" className="h-5 w-5 timeline-svg"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" /></svg>
                    </div>
                    <div className="timeline-end mb-10 p-5">
                        <time className="font-mono italic">Step 4</time>
                        <div className="text-lg font-black text-white">Pay Online</div>
                        Pay securely with UPI, card or net banking. Delivery charges, if any, are shown before you pay.
                    </div>
                    <hr />
                </li>
                <li>
                    <hr />
                    <div className="timeline-middle">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="#D81B8A" className="h-5 w-5"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" /></svg>
                    </div>
                    <div className="timeline-start md:text-end mb-10 p-5 -mt-8">
                        <time className="font-mono italic">Step 5</time>
                        <div className="text-lg font-black text-white">Collect or Get Delivered</div>
                        Track your order online and on WhatsApp, then collect it from our shop or receive it at your door.
                    </div>
                    <hr />
                </li>
            </ul>
        </div>
    )

}
export default Process
