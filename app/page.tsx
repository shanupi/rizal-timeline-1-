import Image from "next/image"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f5f1e6]">
      <Navigation />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-[#e8dcc8] to-[#f5f1e6] py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-[#2c2416] mb-6 text-balance">
            José Rizal: Roots, Struggles, and Heroism
          </h1>
          <p className="text-xl md:text-2xl text-[#5c4d3f] mb-8 text-pretty">A life that shaped a nation's destiny</p>
          <div className="relative w-64 h-80 mx-auto mb-8 rounded-lg overflow-hidden shadow-lg">
            <Image
              src="/jose-rizal-portrait-historical.jpg"
              alt="José Rizal portrait"
              fill
              className="object-cover"
              priority
            />
          </div>
          <p className="text-lg text-[#4a3f35] max-w-2xl mx-auto leading-relaxed">
            Explore the life of José Rizal, the Philippine national hero whose writings, intellect, and sacrifice
            inspired a nation to fight for freedom and justice. This website chronicles his journey from his roots in
            Calamba to his martyrdom at Bagumbayan, examining the character, struggles, and enduring legacy of a man who
            changed history with his pen.
          </p>
        </div>
      </section>

      {/* Navigation Cards */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Link
            href="/early-life"
            className="group bg-white rounded-lg shadow-sm border border-[#dbd0ba] p-6 hover:shadow-md transition-shadow"
          >
            <h2 className="text-2xl font-serif font-bold text-[#a67c52] mb-3 group-hover:text-[#8d6e4c] transition-colors">
              Early Life & Family
            </h2>
            <p className="text-[#5c4d3f] leading-relaxed">
              Discover Rizal's childhood in Calamba, his family background, and the early influences that shaped his
              character and worldview.
            </p>
          </Link>

          <Link
            href="/education"
            className="group bg-white rounded-lg shadow-sm border border-[#dbd0ba] p-6 hover:shadow-md transition-shadow"
          >
            <h2 className="text-2xl font-serif font-bold text-[#a67c52] mb-3 group-hover:text-[#8d6e4c] transition-colors">
              Education
            </h2>
            <p className="text-[#5c4d3f] leading-relaxed">
              Follow Rizal's academic journey from Ateneo to the University of Santo Tomas and his advanced studies in
              Europe.
            </p>
          </Link>

          <Link
            href="/travels"
            className="group bg-white rounded-lg shadow-sm border border-[#dbd0ba] p-6 hover:shadow-md transition-shadow"
          >
            <h2 className="text-2xl font-serif font-bold text-[#a67c52] mb-3 group-hover:text-[#8d6e4c] transition-colors">
              Travels Abroad
            </h2>
            <p className="text-[#5c4d3f] leading-relaxed">
              Explore Rizal's extensive travels across Europe and Asia, where he wrote his revolutionary novels and
              advocated for reform.
            </p>
          </Link>

          <Link
            href="/dapitan"
            className="group bg-white rounded-lg shadow-sm border border-[#dbd0ba] p-6 hover:shadow-md transition-shadow"
          >
            <h2 className="text-2xl font-serif font-bold text-[#a67c52] mb-3 group-hover:text-[#8d6e4c] transition-colors">
              Life in Dapitan
            </h2>
            <p className="text-[#5c4d3f] leading-relaxed">
              Learn about Rizal's four years in exile, where he practiced medicine, taught children, and served his
              community.
            </p>
          </Link>

          <Link
            href="/arrest-execution"
            className="group bg-white rounded-lg shadow-sm border border-[#dbd0ba] p-6 hover:shadow-md transition-shadow"
          >
            <h2 className="text-2xl font-serif font-bold text-[#a67c52] mb-3 group-hover:text-[#8d6e4c] transition-colors">
              Arrest & Execution
            </h2>
            <p className="text-[#5c4d3f] leading-relaxed">
              Witness the final chapter of Rizal's life, from his arrest and trial to his martyrdom at Bagumbayan.
            </p>
          </Link>

          <Link
            href="/character-legacy"
            className="group bg-white rounded-lg shadow-sm border border-[#dbd0ba] p-6 hover:shadow-md transition-shadow"
          >
            <h2 className="text-2xl font-serif font-bold text-[#a67c52] mb-3 group-hover:text-[#8d6e4c] transition-colors">
              Character & Legacy
            </h2>
            <p className="text-[#5c4d3f] leading-relaxed">
              Examine Rizal's virtues and flaws, and understand his enduring impact on the Philippines and the world.
            </p>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}
