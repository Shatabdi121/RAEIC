import outreachProfileOne from "./assets/outreach1.jpeg";
import outreachProfileTwo from "./assets/outreach2.jpeg";

const OutreachConnect = () => (
    <section className="bg-slate-50 px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
            <blockquote className="mx-auto mb-16 max-w-3xl rounded-2xl bg-blue-50 px-6 py-10 text-center shadow-sm sm:px-10">
                <p className="animate-fadeIn text-2xl font-semibold leading-relaxed text-blue-900 motion-reduce:animate-none sm:text-3xl">
                    “Empowering Young Minds: Connecting Students with AI Experts to Explore the Future of Learning”
                </p>
                <cite className="mt-4 block animate-fadeIn text-sm font-medium not-italic tracking-wide text-slate-600 motion-reduce:animate-none">
                    Outreach Connect
                </cite>
            </blockquote>

            <div className="mx-auto max-w-4xl space-y-16">
                <article className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
                    <div className="group relative mx-auto w-full max-w-xs transition-transform duration-500 ease-out hover:-translate-y-1 motion-reduce:transition-none">
                        <div
                            aria-hidden="true"
                            className="absolute inset-1 rotate-6 rounded-[50%] bg-gradient-to-br from-blue-400 via-cyan-300 to-blue-700 transition-transform duration-500 ease-out group-hover:rotate-0 motion-reduce:transition-none"
                        />
                        <img
                            src={outreachProfileOne}
                            alt="Portrait featured in the Outreach Connect section"
                            className="relative aspect-[4/5] w-full rounded-[50%] border-4 border-white object-cover shadow-xl transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
                        />
                    </div>
                    <div className="text-center md:text-left">
                        <h2 className="animate-fadeIn text-2xl font-bold text-blue-900 motion-reduce:animate-none sm:text-3xl">
                            Dr. Ishab Mishra
                        </h2>
                        <p className="mt-4 animate-fadeIn text-lg leading-8 text-slate-700 motion-reduce:animate-none">
                            Womens College Khordha
                        </p>
                    </div>
                </article>

                <article className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
                    <div className="order-2 text-center md:order-1 md:text-right">
                        <h2 className="animate-fadeIn text-2xl font-bold text-blue-900 motion-reduce:animate-none sm:text-3xl">
                            Dr. Mousumi Patel
                        </h2>
                        <p className="mt-4 animate-fadeIn text-lg leading-8 text-slate-700 motion-reduce:animate-none">
                            Womens College Khordha
                        </p>
                    </div>
                    <div className="group relative order-1 mx-auto w-full max-w-xs transition-transform duration-500 ease-out hover:-translate-y-1 motion-reduce:transition-none md:order-2">
                        <div
                            aria-hidden="true"
                            className="absolute inset-1 -rotate-6 rounded-[50%] bg-gradient-to-br from-cyan-300 via-blue-400 to-blue-700 transition-transform duration-500 ease-out group-hover:rotate-0 motion-reduce:transition-none"
                        />
                        <img
                            src={outreachProfileTwo}
                            alt="Portrait featured in the Outreach Connect section"
                            className="relative aspect-[4/5] w-full rounded-[50%] border-4 border-white object-cover shadow-xl transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
                        />
                    </div>
                </article>
            </div>

            <div className="mt-16 rounded-2xl bg-blue-900 px-6 py-8 text-center shadow-lg sm:px-10">
                <p className="mx-auto max-w-4xl animate-fadeIn text-lg leading-8 text-white motion-reduce:animate-none">
                    As part of our commitment to promoting AI awareness and education, 60 students from Women's College, Khordha, will participate in an Outreach Program on the second day of the conference. The students will interact with distinguished speakers and delegates, gaining valuable insights into the applications of Artificial Intelligence in education, learning, and future academic pursuits.
                </p>
            </div>
        </div>
    </section>
);

export default OutreachConnect;