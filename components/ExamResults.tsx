export default function ExamResults() {
  const secondaryExams = [
    {
      exam: 'LGS',
      year: '2019',
      result: '%1,37',
      note: 'Yüzdelik dilim',
      style: 'bg-[#FDF9F0] border-[#EADCC1] text-[#111C33]',
    },
    {
      exam: 'MSÜ Sayısal',
      year: '2023',
      result: '2335.',
      note: 'Hava Harp tüm mülakatlar geçildi',
      style: 'bg-[#F4F6FA] border-[#DCE3F0] text-[#111C33]',
    },
    {
      exam: 'ODTÜ EPE',
      year: '2024',
      result: '91.5',
      note: 'İngilizce Yeterlilik',
      style: 'bg-[#F8F7F4] border-stone-200 text-[#111C33]',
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
          <span className="inline-block rounded-full bg-[#FAF2E1] border border-[#E8D8B8] text-[#8A5D1A] px-4 py-1 text-sm font-bold mb-2.5">
            Akademik Geçmiş
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#111C33]">
            Sınav Sonuçlarım
          </h2>
        </div>

        {/* Prestigious Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* Featured YKS Midnight Navy Card */}
          <div className="md:col-span-5 rounded-[30px] bg-gradient-to-br from-[#111C33] via-[#172542] to-[#1D3056] p-7 sm:p-8 text-white shadow-[0_20px_46px_rgba(17,28,51,0.22)] flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-white/10 px-3.5 py-1 text-xs font-bold tracking-wide text-slate-200">
                YKS SAYISAL · 2023
              </span>
              <span className="rounded-full bg-[#E5C07B] text-[#111C33] px-3 py-1 text-xs font-extrabold">
                ODTÜ CENG
              </span>
            </div>

            <div className="my-6">
              <div className="font-display text-5xl sm:text-6xl font-semibold leading-none text-[#FDF8EE]">
                Türkiye 536.
              </div>
              <p className="mt-3 text-base sm:text-lg font-medium text-slate-300 leading-relaxed">
                ODTÜ Bilgisayar Mühendisliği bölümüne yerleştiğim sıralama.
              </p>
            </div>

            <div className="text-xs sm:text-sm font-bold text-[#E5C07B]">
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
                  <div className="flex items-center justify-between text-xs font-bold text-stone-500 mb-2">
                    <span>{item.exam}</span>
                    <span>{item.year}</span>
                  </div>
                  <div className="font-display text-3xl sm:text-4xl font-semibold">
                    {item.result}
                  </div>
                  <p className="mt-1.5 text-xs sm:text-sm font-bold text-stone-500 leading-snug">
                    {item.note}
                  </p>
                </div>
              ))}
            </div>

            <div className="rounded-[26px] border border-stone-200/80 bg-[#F8F7F4] p-5 sm:p-6 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
                <h3 className="font-display text-lg sm:text-xl font-semibold text-[#111C33]">
                  ODTÜ Ders Notlarım
                </h3>
                <span className="text-xs font-bold text-stone-500">
                  Matematik · Fizik · İngilizce
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {courseGrades.map((course) => (
                  <div
                    key={course.course}
                    className="rounded-2xl border border-stone-200/80 bg-white px-3 py-2.5 flex items-center justify-between gap-2"
                  >
                    <span className="text-xs sm:text-sm font-bold text-stone-700 truncate">
                      {course.course}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-extrabold flex-shrink-0 ${
                        course.grade === 'AA'
                          ? 'bg-[#111C33] text-[#F5D693]'
                          : 'bg-[#FAF2E1] text-[#8A5D1A]'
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
