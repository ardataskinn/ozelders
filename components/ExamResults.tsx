export default function ExamResults() {
  const secondaryExams = [
    {
      exam: 'LGS',
      year: '2019',
      result: '%1,37',
      note: 'Yüzdelik dilim',
      style: 'bg-[#FFF8F0] border-[#EED9C0] text-[#2A1E17]',
    },
    {
      exam: 'MSÜ Sayısal',
      year: '2023',
      result: '2335.',
      note: 'Hava Harp tüm mülakatlar geçildi',
      style: 'bg-[#FAF5EE] border-[#E8DDD0] text-[#2A1E17]',
    },
    {
      exam: 'ODTÜ EPE',
      year: '2024',
      result: '91.5',
      note: 'İngilizce Yeterlilik',
      style: 'bg-[#F5F7F2] border-[#DDE6D8] text-[#2A1E17]',
    },
  ]

  const courseGrades = [
    { course: 'Kalkülüs I', grade: 'AA' },
    { course: 'Kalkülüs II', grade: 'AA' },
    { course: 'Diferansiyel', grade: 'BA' },
    { course: 'Fizik I', grade: 'BA' },
    { course: 'Fizik II', grade: 'BA' },
    { course: 'ENG101', grade: 'AA' },
    { course: 'ENG102', grade: 'BA' },
    { course: 'ENG211', grade: 'AA' },
  ]

  return (
    <section id="results" className="py-16 sm:py-20 px-5 sm:px-8 bg-white scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-xl mx-auto mb-10">
          <span className="inline-block rounded-full bg-[#FBF0E4] border border-[#EDD8BE] text-[#9A421D] px-4 py-1 text-sm font-bold mb-2.5">
            Akademik Geçmiş
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#2A1E17]">
            Sınav Sonuçlarım
          </h2>
        </div>

        {/* Warm Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* Featured YKS Warm Espresso/Terracotta Card */}
          <div className="md:col-span-5 rounded-[30px] bg-gradient-to-br from-[#2A1E17] via-[#3A271E] to-[#523020] p-7 sm:p-8 text-white shadow-[0_20px_46px_rgba(42,30,23,0.22)] flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-white/10 px-3.5 py-1 text-xs font-bold tracking-wide text-[#F5E7D8]">
                YKS SAYISAL · 2023
              </span>
              <span className="rounded-full bg-[#F3C27A] text-[#2A1E17] px-3 py-1 text-xs font-extrabold">
                ODTÜ CENG
              </span>
            </div>

            <div className="my-6">
              <div className="font-display text-5xl sm:text-6xl font-semibold leading-none text-[#FFF7ED]">
                Türkiye 536.
              </div>
              <p className="mt-3 text-base sm:text-lg font-medium text-[#E5D3C4] leading-relaxed">
                ODTÜ Bilgisayar Mühendisliği bölümüne yerleştiğim sıralama.
              </p>
            </div>

            <div className="text-xs sm:text-sm font-bold text-[#F3C27A]">
              Sınav stratejisi + güçlü matematik &amp; fen temeli
            </div>
          </div>

          {/* Right 7 columns */}
          <div className="md:col-span-7 flex flex-col gap-5">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {secondaryExams.map((item) => (
                <div
                  key={item.exam}
                  className={`rounded-[26px] border p-5 flex flex-col justify-between ${item.style}`}
                >
                  <div className="flex items-center justify-between text-xs font-bold text-[#7B695D] mb-2">
                    <span>{item.exam}</span>
                    <span>{item.year}</span>
                  </div>
                  <div className="font-display text-3xl sm:text-4xl font-semibold">
                    {item.result}
                  </div>
                  <p className="mt-1.5 text-xs sm:text-sm font-bold text-[#7B695D] leading-snug">
                    {item.note}
                  </p>
                </div>
              ))}
            </div>

            <div className="rounded-[26px] border border-[#EAE0D5] bg-[#FBF8F3] p-5 sm:p-6 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
                <h3 className="font-display text-lg sm:text-xl font-semibold text-[#2A1E17]">
                  ODTÜ Ders Notlarım
                </h3>
                <span className="text-xs font-bold text-[#7B695D]">
                  Matematik · Fizik · İngilizce
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {courseGrades.map((course) => (
                  <div
                    key={course.course}
                    className="rounded-2xl border border-[#EAE0D5] bg-white px-3 py-2.5 flex items-center justify-between gap-2"
                  >
                    <span className="text-xs sm:text-sm font-bold text-[#4D3D33] truncate">
                      {course.course}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-extrabold flex-shrink-0 ${
                        course.grade === 'AA'
                          ? 'bg-[#B84A27] text-white'
                          : 'bg-[#FBF0E4] text-[#9A421D]'
                      }`}
                    >
                      {course.grade}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
