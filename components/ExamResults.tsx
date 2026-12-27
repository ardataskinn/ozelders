export default function ExamResults() {
  const secondaryExams = [
    {
      exam: 'LGS',
      year: '2019',
      result: '%1,37',
      note: 'Yüzdelik dilim',
      style: 'bg-[#FFFDF5] border-[#F2E4BA]',
    },
    {
      exam: 'MSÜ Sayısal',
      year: '2023',
      result: '2335.',
      note: 'Hava Harp tüm mülakatlar geçildi',
      style: 'bg-[#F4F8FF] border-[#DBE7FD]',
    },
    {
      exam: 'ODTÜ EPE',
      year: '2024',
      result: '91.5',
      note: 'İngilizce Yeterlilik',
      style: 'bg-[#F8F5FF] border-[#E4DBFA]',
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
    <section id="results" className="py-20 sm:py-24 px-5 sm:px-8 bg-white scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-xl mx-auto mb-11">
          <span className="inline-block rounded-full bg-[#EEF4FF] border border-[#DBE7FD] text-[#4C6BB5] px-4 py-1 text-sm font-bold mb-2.5">
            Akademik Geçmiş
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#1E2433]">
            Sınav Sonuçlarım
          </h2>
        </div>

        {/* Hairline Pastel Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* Featured YKS Pastel Sky-Lavender Glass Card */}
          <div className="relative overflow-hidden md:col-span-5 rounded-[28px] border border-[#C7D2F5] bg-gradient-to-br from-[#EEF4FF] via-[#F4F0FF] to-[#FFF9EA] p-7 sm:p-8 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-white/85 border border-indigo-100 px-3.5 py-1 text-xs font-bold text-[#4C58B5]">
                YKS SAYISAL · 2023
              </span>
              <span className="rounded-full bg-[#FEF3C7] text-[#8A6518] px-3 py-1 text-xs font-bold">
                ODTÜ CENG
              </span>
            </div>

            <div className="my-6">
              <div className="font-display text-5xl sm:text-6xl font-semibold leading-none text-[#1E2433]">
                Türkiye 536.
              </div>
              <p className="mt-3 text-base sm:text-lg font-medium text-slate-600 leading-relaxed">
                ODTÜ Bilgisayar Mühendisliği bölümüne yerleştiğim sıralama.
              </p>
            </div>

            <div className="text-xs sm:text-sm font-bold text-[#525EC4]">
              Sınav stratejisi + güçlü matematik &amp; fen temeli
            </div>
          </div>

          {/* Right 7 columns */}
          <div className="md:col-span-7 flex flex-col gap-5">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {secondaryExams.map((item) => (
                <div
                  key={item.exam}
                  className={`rounded-[24px] border p-5 flex flex-col justify-between text-[#1E2433] ${item.style}`}
                >
                  <div className="flex items-center justify-between text-xs font-bold text-slate-400 mb-2">
                    <span>{item.exam}</span>
                    <span>{item.year}</span>
                  </div>
                  <div className="font-display text-3xl sm:text-4xl font-semibold">
                    {item.result}
                  </div>
                  <p className="mt-1.5 text-xs sm:text-sm font-semibold text-slate-500 leading-snug">
                    {item.note}
                  </p>
                </div>
              ))}
            </div>

            {/* Minimal hairline ODTÜ grades */}
            <div className="rounded-[24px] border border-slate-200/75 bg-[#FAFBFD] p-5 sm:p-6 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
                <h3 className="font-display text-lg sm:text-xl font-semibold text-[#1E2433]">
                  ODTÜ Ders Notlarım
                </h3>
                <span className="text-xs font-semibold text-slate-400">
                  Matematik · Fizik · İngilizce
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {courseGrades.map((course) => (
                  <div
                    key={course.course}
                    className="rounded-2xl border border-slate-200/70 bg-white px-3 py-2.5 flex items-center justify-between gap-2"
                  >
                    <span className="text-xs sm:text-sm font-bold text-slate-600 truncate">
                      {course.course}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-bold flex-shrink-0 ${
                        course.grade === 'AA'
                          ? 'bg-[#EEF2FF] text-[#4C58B5]'
                          : 'bg-[#FEF6DF] text-[#8A6518]'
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
