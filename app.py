from flask import Flask, render_template
import pandas as pd

app = Flask(__name__)
df = pd.read_csv("data_dm_jabar.csv")

@app.route("/")
def index():
    total_data = int(len(df))
    jumlah_kabupaten = int(df['nama_kabupaten_kota'].nunique())
    tahun_min = int(df['tahun'].min())
    tahun_max = int(df['tahun'].max())

    tables = df[['nama_kabupaten_kota', 'jumlah_penderita_dm', 'tahun']].head(50)

    chart = df.groupby('tahun')['jumlah_penderita_dm'].sum()

    top5 = df.groupby('nama_kabupaten_kota')['jumlah_penderita_dm'] \
             .sum().sort_values(ascending=False).head(5)

    return render_template(
        "index.html",
        total_data=total_data,
        jumlah_kabupaten=jumlah_kabupaten,
        tahun_min=tahun_min,
        tahun_max=tahun_max,
        tables=tables.to_dict(orient="records"),
        chart_labels=[int(x) for x in chart.index],
        chart_values=[int(x) for x in chart.values],
        top5={k: int(v) for k, v in top5.items()}
    )

if __name__ == "__main__":
    app.run(debug=True)
