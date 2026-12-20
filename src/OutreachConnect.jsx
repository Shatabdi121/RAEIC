import outreachProfileOne from "./assets/outreach1.jpeg";
import outreachProfileTwo from "./assets/outreach2.jpeg";

import outreachProfileThree from "./assets/outreach3.jpeg";

const OutreachConnect = () => (
    <section className="bg-slate-50 px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-6xl">
            <blockquote className="mx-auto mb-12 max-w-3xl rounded-3xl bg-blue-50 px-5 py-8 text-center shadow-sm sm:mb-16 sm:px-10 sm:py-10">
                <p className="animate-fadeIn text-xl font-semibold leading-relaxed text-blue-900 motion-reduce:animate-none sm:text-2xl lg:text-3xl">
                    “Empowering Young Minds: Connecting Students with AI Experts to Explore the Future of Learning”
                </p>
                <cite className="mt-4 block animate-fadeIn text-xs font-semibold uppercase tracking-widest not-italic text-slate-600 motion-reduce:animate-none sm:text-sm">
                    Outreach Connect
                </cite>
            </blockquote>

            <div className="mx-auto max-w-4xl space-y-12 sm:space-y-16 lg:space-y-20">
                {/* Profile 1 */}
                <article className="grid items-center gap-6 sm:gap-8 md:grid-cols-2 md:gap-12">
                    <div className="group relative mx-auto w-56 transition-transform duration-500 ease-out hover:-translate-y-1 motion-reduce:transition-none sm:w-64 md:w-72">
                        {/* Squircle gradient backdrop */}
                        <div
                            aria-hidden="true"
                            className="absolute inset-0 rotate-6 rounded-[30%] bg-gradient-to-br from-blue-400 via-cyan-300 to-blue-700 transition-transform duration-500 ease-out group-hover:rotate-0 motion-reduce:transition-none"
                        />
                        {/* Superellipse portrait frame */}
                        <div className="relative aspect-square w-full overflow-hidden rounded-[30%] border-4 border-white bg-white shadow-xl">
                            <img
                                src={outreachProfileOne}
                                alt="Dr. Ishab Mishra"
                                className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none"
                            />
                        </div>
                    </div>
                    <div className="text-center md:text-left">
                        <h2 className="animate-fadeIn text-2xl font-bold tracking-tight text-blue-900 motion-reduce:animate-none sm:text-3xl">
                            Dr. Ishab Mishra
                        </h2>
                        <p className="mt-2 animate-fadeIn text-base font-medium text-slate-600 motion-reduce:animate-none sm:mt-3 sm:text-lg">
                            Women's College, Khordha
                        </p>
                    </div>
                </article>

                {/* Profile 2 */}
                <article className="grid items-center gap-6 sm:gap-8 md:grid-cols-2 md:gap-12">
                    <div className="order-2 text-center md:order-1 md:text-right">
                        <h2 className="animate-fadeIn text-2xl font-bold tracking-tight text-blue-900 motion-reduce:animate-none sm:text-3xl">
                            Dr. Mousumi Patel
                        </h2>
                        <p className="mt-2 animate-fadeIn text-base font-medium text-slate-600 motion-reduce:animate-none sm:mt-3 sm:text-lg">
                            Women's College, Khordha
                        </p>
                    </div>
                    <div className="group relative order-1 mx-auto w-56 transition-transform duration-500 ease-out hover:-translate-y-1 motion-reduce:transition-none sm:w-64 md:order-2 md:w-72">
                        {/* Squircle gradient backdrop */}
                        <div
                            aria-hidden="true"
                            className="absolute inset-0 -rotate-6 rounded-[30%] bg-gradient-to-br from-cyan-300 via-blue-400 to-blue-700 transition-transform duration-500 ease-out group-hover:rotate-0 motion-reduce:transition-none"
                        />
                        {/* Superellipse portrait frame */}
                        <div className="relative aspect-square w-full overflow-hidden rounded-[30%] border-4 border-white bg-white shadow-xl">
                            <img
                                src={outreachProfileTwo}
                                alt="Dr. Mousumi Patel"
                                className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none"
                            />
                        </div>
                    </div>
                </article>

                {/* Profile 3 */}
                <article className="grid items-center gap-6 sm:gap-8 md:grid-cols-2 md:gap-12">
                    <div className="group relative mx-auto w-56 transition-transform duration-500 ease-out hover:-translate-y-1 motion-reduce:transition-none sm:w-64 md:w-72">
                        <div
                            aria-hidden="true"
                            className="absolute inset-0 rotate-6 rounded-[30%] bg-gradient-to-br from-blue-400 via-cyan-300 to-blue-700 transition-transform duration-500 ease-out group-hover:rotate-0 motion-reduce:transition-none"
                        />
                        <div className="relative aspect-square w-full overflow-hidden rounded-[30%] border-4 border-white bg-white shadow-xl">
                            <img
                                src={outreachProfileThree}
                                alt="Dr. Ashis Kumar Pati"
                                className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none"
                            />
                        </div>
                    </div>
                    <div className="text-center md:text-left">
                        <h2 className="animate-fadeIn text-2xl font-bold tracking-tight text-blue-900 motion-reduce:animate-none sm:text-3xl">
                            Dr. Ashis Kumar Pati
                        </h2>
                        <p className="mt-2 animate-fadeIn text-base font-medium text-slate-600 motion-reduce:animate-none sm:mt-3 sm:text-lg">
                            Resource Person for outreach program, <br/>SOA   University, Bhubaneswar 
                        </p>
                    </div>
                </article>
            </div>

            <div className="mt-12 rounded-3xl bg-blue-900 px-5 py-7 text-center shadow-lg sm:mt-16 sm:px-10 sm:py-10">
                <p className="mx-auto max-w-4xl animate-fadeIn text-base leading-7 text-blue-50 motion-reduce:animate-none sm:text-lg sm:leading-8">
                    As part of our commitment to promoting AI awareness and education, 60 students from Women's College, Khordha, will participate in an Outreach Program on the second day of the conference. The students will interact with distinguished speakers and delegates, gaining valuable insights into the applications of Artificial Intelligence in education, learning, and future academic pursuits.
                </p>
            </div>
        </div>
    </section>
);

export default OutreachConnect;