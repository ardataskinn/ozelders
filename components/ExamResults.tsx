export default function ExamResults() {
  const secondaryExams = [
    {
      exam: 'LGS',
      year: '2019',
      result: '%1,37',
      note: 'Yüzdelik dilim · Fen Lisesi',
      style: 'bg-amber-50/95 border-amber-200 text-amber-950',
    },
    {
      exam: 'MSÜ Sayısal',
      year: '2023',
      result: '2335.',
      note: 'Hava Harp tüm mülakatlar geçildi',
      style: 'bg-emerald-50/90 border-emerald-200 text-emerald-950',
    },
    {
      exam: 'ODTÜ EPE',
      year: '2024',
      result: '91.5',
      note: 'İngilizce Yeterlilik Puanı',
      style: 'bg-rose-50/85 border-rose-200 text-rose-950',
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
    <section id="results" className="py-16 sm:py-24 px-5 sm:px-8 bg-white scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-11">
          <span className="inline-block rounded-full bg-emerald-100 text-emerald-800 px-4 py-1.5 text-sm font-extrabold mb-3">
            Akademik Geçmiş
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold text-slate-900">
            Sınav Derecelerim &amp; ODTÜ Notlarım
          </h2>
          <p className="mt-3 text-base sm:text-lg font-medium text-slate-600">
            Bu sınavlardan kendim de yeni geçtiğim için öğrencinin hangi noktada tıkandığını çok iyi
            biliyorum.
          </p>
        </div>

        {/* Dynamic Bento Grid: Featured YKS 536. tile + 3 pastel tiles */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 mb-6">
          {/* Featured YKS Hero Bento Card */}
          <div className="md:col-span-5 rounded-[30px] bg-gradient-to-br from-indigo-600 via-blue-600 to-indigo-700 p-7 sm:p-8 text-white shadow-[0_18px_40px_rgba(79,70,229,0.22)] flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-white/15 px-3.5 py-1 text-xs font-extrabold tracking-wide">
                YKS SAYISAL · 2023
              </span>
              <span className="rounded-full bg-amber-300 text-slate-900 px-3 py-1 text-xs font-extrabold">
                ODTÜ CENG
              </span>
            </div>

            <div className="my-6">
              <div className="font-display text-5xl sm:text-6xl font-semibold leading-none">
                Türkiye 536.
              </div>
              <p className="mt-3 text-base sm:text-lg font-medium text-indigo-100 leading-relaxed">
                Orta Doğu Teknik Üniversitesi Bilgisayar Mühendisliği bölümüne yerleştiğim sıralama.
              </p>
            </div>

            <div className="text-xs sm:text-sm font-bold text-indigo-200">
              Sınav stratejisi + güçlü matematik &amp; fen temeli
            </div>
          </div>

          {/* Right 7 columns: 3 secondary exams + ODTÜ grades bento */}
          <div className="md:col-span-7 flex flex-col gap-5">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {secondaryExams.map((item) => (
                <div
                  key={item.exam}
                  className={`rounded-[26px] border-2 p-5 flex flex-col justify-between ${item.style}`}
                >
                  <div className="flex items-center justify-between text-xs font-extrabold opacity-75 mb-2">
                    <span>{item.exam}</span>
                    <span>{item.year}</span>
                  </div>
                  <div className="font-display text-3xl sm:text-4xl font-semibold">
                    {item.result}
                  </div>
                  <p className="mt-2 text-xs sm:text-sm font-bold opacity-75 leading-snug">
                    {item.note}
                  </p>
                </div>
              ))}
            </div>

            {/* ODTÜ Grades inside Bento */}
            <div className="rounded-[26px] border-2 border-slate-100 bg-[#F8FAFF] p-5 sm:p-6 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <h3 className="font-display text-lg sm:text-xl font-semibold text-slate-900">
                  ODTÜ Temel Ders Notlarım
                </h3>
                <span className="text-xs font-bold text-slate-500">
                  Matematik · Fizik · İngilizce
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {courseGrades.map((course) => (
                  <div
                    key={course.course}
                    className="rounded-2xl border border-slate-200/80 bg-white px-3 py-2.5 flex items-center justify-between gap-2"
                  >
                    <span className="text-xs sm:text-sm font-bold text-slate-700 truncate">
                      {course.course}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-extrabold flex-shrink-0 ${
                        course.grade === 'AA'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-indigo-100 text-indigo-800'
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
