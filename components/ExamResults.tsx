export default function ExamResults() {
  const examResults = [
    {
      exam: 'YKS Sayısal',
      year: '2023',
      result: 'Türkiye 536.sı',
      highlight: true,
      note: 'ODTÜ Bilgisayar Mühendisliği',
    },
    {
      exam: 'LGS',
      year: '2019',
      result: '%1,37 Dilim',
      highlight: false,
      note: 'Fen Lisesi yerleştirme',
    },
    {
      exam: 'MSÜ Sayısal',
      year: '2023',
      result: 'Türkiye 2335.si',
      highlight: false,
      note: 'Hava Harp tüm mülakatları geçildi',
    },
    {
      exam: 'ODTÜ EPE',
      year: '2024',
      result: '91.5 Puan',
      highlight: false,
      note: 'İngilizce Yeterlilik Sınavı',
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
    <section id="results" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white scroll-mt-16">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-xl mb-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary-600 mb-2">
            Akademik Geçmiş
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">
            Sınav Derecelerim &amp; ODTÜ Notlarım
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            Hem LGS hem YKS sürecini yakından yaşamış bir öğrenci olarak sınav tekniğini ve akademik
            temeli birlikte aktarıyorum.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {examResults.map((item) => (
            <div
              key={item.exam}
              className={`rounded-2xl border p-5 transition-colors ${
                item.highlight
                  ? 'border-primary-200 bg-primary-50/40'
                  : 'border-slate-200/90 bg-white'
              }`}
            >
              <div className="flex items-center justify-between text-xs font-medium text-slate-500 mb-3">
                <span className="font-semibold text-slate-700">{item.exam}</span>
                <span>{item.year}</span>
              </div>
              <div className="text-2xl font-bold tracking-tight text-slate-900">
                {item.result}
              </div>
              {item.note && (
                <p className="mt-1.5 text-xs text-slate-500">{item.note}</p>
              )}
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-slate-200/90 bg-slate-50/60 p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <h3 className="text-sm font-semibold text-slate-900">
              ODTÜ Temel Ders Notlarım
            </h3>
            <span className="text-xs text-slate-500">
              Matematik, Fizik ve Akademik İngilizce
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
            {courseGrades.map((course) => (
              <div
                key={course.course}
                className="rounded-xl border border-slate-200/80 bg-white px-3 py-2.5 text-center"
              >
                <div className="text-xs text-slate-500 font-medium truncate">
                  {course.course}
                </div>
                <span
                  className={`mt-1 inline-block rounded-md px-2 py-0.5 text-xs font-bold ${
                    course.grade === 'AA'
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-primary-50 text-primary-700'
                  }`}
                >
                  {course.grade}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
