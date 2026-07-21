"use client";

import { useEffect, useState } from "react";
import api from "../services/api";

export default function Home() {
  const [buku, setBuku] = useState([]);

  const [form, setForm] = useState({
    judul: "",
    author: "",
    tahun_terbit: "",
    stok: "",
  });

  const [editId, setEditId] = useState(null);

  useEffect(() => {
    getBuku();
  }, []);

  // GET DATA
  const getBuku = async () => {
    try {
      const res = await api.get("/buku");
      setBuku(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // INPUT FORM
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // TAMBAH BUKU
  const tambahBuku = async () => {
    try {
      await api.post("/buku", form);

      alert("Buku berhasil ditambahkan!");

      setForm({
        judul: "",
        author: "",
        tahun_terbit: "",
        stok: "",
      });

      getBuku();
    } catch (err) {
      console.log(err);
      alert("Gagal menambahkan buku");
    }
  };

  // HAPUS BUKU
  const hapusBuku = async (id) => {
    const konfirmasi = confirm("Yakin ingin menghapus buku ini?");

    if (!konfirmasi) return;

    try {
      await api.delete(`/buku/${id}`);

      alert("Buku berhasil dihapus!");

      getBuku();
    } catch (err) {
      console.log(err);
      alert("Gagal menghapus buku");
    }
  };

  // EDIT
  const editBuku = (item) => {
    setEditId(item._id);

    setForm({
      judul: item.judul,
      author: item.author,
      tahun_terbit: item.tahun_terbit,
      stok: item.stok,
    });
  };

  // UPDATE
  const updateBuku = async () => {
    try {
      await api.put(`/buku/${editId}`, form);

      alert("Buku berhasil diupdate!");

      setEditId(null);

      setForm({
        judul: "",
        author: "",
        tahun_terbit: "",
        stok: "",
      });

      getBuku();
    } catch (err) {
      console.log(err);
      alert("Gagal update buku");
    }
  };

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-5">
        Daftar Buku
      </h1>

      <div className="mb-6 space-y-2">

        <input
          type="text"
          name="judul"
          placeholder="Judul Buku"
          value={form.judul}
          onChange={handleChange}
          className="border p-2 w-full"
        />

        <input
          type="text"
          name="author"
          placeholder="Author"
          value={form.author}
          onChange={handleChange}
          className="border p-2 w-full"
        />

        <input
          type="number"
          name="tahun_terbit"
          placeholder="Tahun Terbit"
          value={form.tahun_terbit}
          onChange={handleChange}
          className="border p-2 w-full"
        />

        <input
          type="number"
          name="stok"
          placeholder="Stok"
          value={form.stok}
          onChange={handleChange}
          className="border p-2 w-full"
        />

        <button
          onClick={editId ? updateBuku : tambahBuku}
          className={`px-5 py-2 rounded text-white ${
            editId ? "bg-yellow-500" : "bg-blue-600"
          }`}
        >
          {editId ? "Update Buku" : "Tambah Buku"}
        </button>

      </div>

      <table className="border border-collapse w-full">
        <thead>
          <tr className="bg-gray-300">
            <th className="border p-2">Judul</th>
            <th className="border p-2">Author</th>
            <th className="border p-2">Tahun</th>
            <th className="border p-2">Stok</th>
            <th className="border p-2">Aksi</th>
          </tr>
        </thead>

        <tbody>
          {buku.map((item) => (
            <tr key={item._id}>
              <td className="border p-2">{item.judul}</td>
              <td className="border p-2">{item.author}</td>
              <td className="border p-2">{item.tahun_terbit}</td>
              <td className="border p-2">{item.stok}</td>

              <td className="border p-2">

                <button
                  onClick={() => editBuku(item)}
                  className="bg-yellow-500 text-white px-3 py-1 rounded mr-2"
                >
                  Edit
                </button>

                <button
                  onClick={() => hapusBuku(item._id)}
                  className="bg-red-600 text-white px-3 py-1 rounded"
                >
                  Hapus
                </button>

              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}