import { PageLayout } from "@/components/page-layout"
import Link from "next/link"

export default function ReferencesPage() {
  return (
    <PageLayout title="References">
      <div className="space-y-6">
        <p className="text-lg text-[#003087]">
          This website draws from authoritative sources on José Rizal&apos;s life, works, and legacy. The following
          references provide comprehensive information for those wishing to learn more about the Philippine national
          hero.
        </p>

        <div className="space-y-4">
          <div className="border-l-4 border-[#003087] pl-4">
            <p className="font-semibold text-[#003087]">Guerrero, Leon Ma.</p>
            <p className="text-[#003087] italic">The First Filipino: A Biography of José Rizal</p>
            <p className="text-sm text-[#003087]">
              National Historical Institute, 1963. Widely considered the definitive English-language biography of Rizal.
            </p>
          </div>

          <div className="border-l-4 border-[#003087] pl-4">
            <p className="font-semibold text-[#003087]">Zaide, Gregorio F. & Zaide, Sonia M.</p>
            <p className="text-[#003087] italic">
              José Rizal: Life, Works, and Writings of a Genius, Writer, Scientist, and National Hero
            </p>
            <p className="text-sm text-[#003087]">
              All-Nations Publishing, 1999. Comprehensive academic text used in Philippine universities.
            </p>
          </div>

          <div className="border-l-4 border-[#003087] pl-4">
            <p className="font-semibold text-[#003087]">Ocampo, Ambeth R.</p>
            <p className="text-[#003087] italic">Rizal Without the Overcoat</p>
            <p className="text-sm text-[#003087]">
              Anvil Publishing, 2012. Accessible essays that humanize Rizal and make his story relatable to modern
              readers.
            </p>
          </div>

          <div className="border-l-4 border-[#003087] pl-4">
            <p className="font-semibold text-[#003087]">Coates, Austin</p>
            <p className="text-[#003087] italic">Rizal: Philippine Nationalist and Martyr</p>
            <p className="text-sm text-[#003087]">
              Oxford University Press, 1968. Well-researched biography by a British colonial administrator turned
              historian.
            </p>
          </div>

          <div className="border-l-4 border-[#003087] pl-4">
            <p className="font-semibold text-[#003087]">National Historical Commission of the Philippines</p>
            <p className="text-[#003087] italic">The Trial of Rizal</p>
            <p className="text-sm text-[#003087]">
              Official government documentation of Rizal&apos;s trial and execution.{" "}
              <a
                href="https://nhcp.gov.ph"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#003087] hover:text-[#CE1126] underline"
              >
                https://nhcp.gov.ph
              </a>
            </p>
          </div>

          <div className="border-l-4 border-[#003087] pl-4">
            <p className="font-semibold text-[#003087]">Rizal, José</p>
            <p className="text-[#003087] italic">Noli Me Tangere (Touch Me Not)</p>
            <p className="text-sm text-[#003087]">
              Berlin: Berliner Buchdruckerei-Aktiengesellschaft, 1887. Rizal&apos;s first novel exposing colonial abuses.
            </p>
          </div>

          <div className="border-l-4 border-[#003087] pl-4">
            <p className="font-semibold text-[#003087]">Rizal, José</p>
            <p className="text-[#003087] italic">El Filibusterismo (The Reign of Greed)</p>
            <p className="text-sm text-[#003087]">
              Ghent: F. Meyer-Van Loo Press, 1891. Rizal&apos;s second novel depicting the consequences of oppression.
            </p>
          </div>

          <div className="border-l-4 border-[#003087] pl-4">
            <p className="font-semibold text-[#003087]">Rizal, José</p>
            <p className="text-[#003087] italic">Mi Último Adiós (My Last Farewell)</p>
            <p className="text-sm text-[#003087]">
              1896. Rizal&apos;s final poem, written on the eve of his execution, expressing his love for the Philippines.
            </p>
          </div>

          <div className="border-l-4 border-[#003087] pl-4">
            <p className="font-semibold text-[#003087]">Schumacher, John N., S.J.</p>
            <p className="text-[#003087] italic">The Propaganda Movement: 1880-1895</p>
            <p className="text-sm text-[#003087]">
              Ateneo de Manila University Press, 1997. Scholarly analysis of the reform movement Rizal was part of.
            </p>
          </div>

          <div className="border-l-4 border-[#003087] pl-4">
            <p className="font-semibold text-[#003087]">Bantug, A. & Ventura, R.</p>
            <p className="text-[#003087] italic">Indio Bravo: The Story of José Rizal</p>
            <p className="text-sm text-[#003087]">
              Tahanan Books, 1994. Illustrated biography suitable for younger readers and general audiences.
            </p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-[#e8f0ff] to-white rounded-lg p-6 mt-8 border-2 border-[#003087]">
          <h2 className="text-xl font-serif font-bold text-[#003087] mb-3">Additional Resources</h2>
          <ul className="space-y-2 text-[#003087]">
            <li>
              <strong>José Rizal University:</strong> Academic institution dedicated to Rizal studies and research
            </li>
            <li>
              <strong>Rizal Shrine, Calamba:</strong> Museum at Rizal&apos;s birthplace with artifacts and exhibits
            </li>
            <li>
              <strong>Rizal Shrine, Dapitan:</strong> Preserved site of Rizal&apos;s exile with original structures
            </li>
            <li>
              <strong>Fort Santiago, Manila:</strong> Museum and memorial at the site of Rizal&apos;s imprisonment
            </li>
            <li>
              <strong>Rizal Park (Luneta):</strong> National park and monument at the site of Rizal&apos;s execution
            </li>
          </ul>
        </div>

        <div className="bg-white border-2 border-[#FCD116] rounded-lg p-6 mt-6">
          <h2 className="text-xl font-serif font-bold text-[#003087] mb-3">Online Archives</h2>
          <p className="text-[#003087] mb-4">
            Many of Rizal&apos;s works are now in the public domain and available online:
          </p>
          <ul className="space-y-2 text-[#003087]">
            <li>
              <strong>Project Gutenberg:</strong> Free digital copies of Rizal&apos;s novels in English translation
            </li>
            <li>
              <strong>Internet Archive:</strong> Historical documents, photographs, and rare editions
            </li>
            <li>
              <strong>National Library of the Philippines:</strong> Digital collections of Rizaliana
            </li>
            <li>
              <strong>Filipiniana.net:</strong> Comprehensive online resource for Philippine history and culture
            </li>
          </ul>
        </div>

        <div className="text-center mt-8 pt-8 border-t-4 border-[#003087]">
          <Link
            href="/"
            className="inline-block bg-[#003087] text-white px-6 py-3 rounded-lg hover:bg-[#CE1126] transition-colors font-medium"
          >
            Return to Homepage
          </Link>
        </div>
      </div>
    </PageLayout>
  )
}
