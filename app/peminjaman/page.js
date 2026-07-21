"use client";

import { useEffect, useState } from "react";
import api from "../../services/api";

export default function Peminjaman() {
  const [peminjaman, setPeminjaman] = useState([]);
  const [buku, setBuku] = useState([]);

  const [form, setForm] = useState({
    nama_peminjam: "",
    buku: "",
  });

  useEffect(() => {
    getPeminjaman();
    getBuku();
  }, []);

  // =========================
  // GET DATA PEMINJAMAN
  // =========================
  const getPeminjaman = async () => {
    try {
      const res = await api.get("/peminjaman");
      setPeminjaman(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // =========================
  // GET DATA BUKU
  // =========================
  const getBuku = async () => {
    try {
      const res = await api.get("/buku");
      setBuku(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // =========================
  // HANDLE FORM
  // =========================
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // =========================
  // PINJAM BUKU
  // =========================
  const pinjamBuku = async () => {
    try {
      await api.post("/peminjaman", form);

      alert("Peminjaman berhasil!");

      setForm({
        nama_peminjam: "",
        buku: "",
      });

      getPeminjaman();
      getBuku();
    } catch (err) {
      console.log(err);
      alert("Gagal meminjam buku");
    }
  };

  // =========================
  // KEMBALIKAN BUKU
  // =========================
  const kembalikanBuku = async (id) => {
    try {
      await api.put(`/peminjaman/${id}`, {
        is_return: true,
      });

      alert("Buku berhasil dikembalikan!");

      getPeminjaman();
      getBuku();
    } catch (err) {
      console.log(err);
      alert("Gagal mengembalikan buku");
    }
  };

  return (
    <div className="p-10">

      <h1 className="text-3xl font-bold mb-5">
        Data Peminjaman
      </h1>

      <div className="mb-6 space-y-2">

        <input
          type="text"
          name="nama_peminjam"
          placeholder="Nama Peminjam"
          value={form.nama_peminjam}
          onChange={handleChange}
          className="border p-2 w-full"
        />

        <select
          name="buku"
          value={form.buku}
          onChange={handleChange}
          className="border p-2 w-full"
        >
          <option value="">Pilih Buku</option>

          {buku.map((item) => (
            <option
              key={item._id}
              value={item._id}
            >
              {item.judul} (Stok: {item.stok})
            </option>
          ))}
        </select>

        <button
          onClick={pinjamBuku}
          className="bg-blue-600 text-white px-5 py-2 rounded"
        >
          Pinjam Buku
        </button>

      </div>

      <table className="border border-collapse w-full">

        <thead>

          <tr className="bg-gray-300">

            <th className="border p-2">
              Nama Peminjam
            </th>

            <th className="border p-2">
              Buku
            </th>

            <th className="border p-2">
              Status
            </th>

            <th className="border p-2">
              Aksi
            </th>

          </tr>

        </thead>

        <tbody>

          {peminjaman.map((item) => (

            <tr key={item._id}>

              <td className="border p-2">
                {item.nama_peminjam}
              </td>

              <td className="border p-2">
                {item.buku?.judul}
              </td>

              <td className="border p-2">
                {item.is_return
                  ? "Sudah Kembali"
                  : "Belum Kembali"}
              </td>

              <td className="border p-2">

                {!item.is_return && (

                  <button
                    onClick={() => kembalikanBuku(item._id)}
                    className="bg-green-600 text-white px-3 py-1 rounded"
                  >
                    Kembalikan
                  </button>

                )}

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}