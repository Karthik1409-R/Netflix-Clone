  "use client";

  import { useState } from "react";
  import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

  interface Movie {
    id: string;
    title: string;
    video: string;
    outimage: string;
    certificate: string;
    genre1: string;
    genre2: string;
    genre3: string;
    season: string;
    quality: string;
  }

  export default function MoviesPage() {
    const [form, setForm] = useState<Partial<Movie>>({});
    const [table, setTable] = useState<string>("movies1");
    const [editingId, setEditingId] = useState<string | null>(null);
    const queryClient = useQueryClient();

    // ✅ Fetch movies
    const { data: movies = [], isLoading } = useQuery<Movie[]>({
      queryKey: ["movies", table],
      queryFn: async () => {
        const res = await fetch(`/admin/Api/movies/list?table=${table}`);
        if (!res.ok) throw new Error("Failed to fetch movies");
        return res.json();
      },
    });

    // ✅ Add / Update movie
    const saveMutation = useMutation({
      mutationFn: async () => {
        const url = editingId ? "/admin/Api/movies/update" : "/admin/Api/movies/add";
        const body = editingId ? { table, id: editingId, ...form } : { table, ...form };

        const res = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        });

        const data = await res.json();
        if (!res.ok) throw new Error(data.error || data.message || "Failed to save movie");
      },
      onSuccess: () => {
        setForm({});
        setEditingId(null);
        queryClient.invalidateQueries({ queryKey: ["movies", table] });
      },
    });

    // ✅ Delete movie
    const deleteMutation = useMutation({
      mutationFn: async (id: string) => {
        const res = await fetch("/admin/Api/movies/delete", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ table, id }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || data.message || "Failed to delete movie");
      },
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["movies", table] });
      },
    });

    function startEdit(movie: Movie) {
      setForm(movie);
      setEditingId(movie.id);
    }

    return (
      <div className="p-2 pt-10 md:p-4">
        <h1 className="text-xl md:text-2xl font-bold mb-4">Movies Management</h1>

        {/* Select table */}
        <div className="mb-4">
          <label className="mr-2 font-semibold">Select Table:</label>
          <select
            value={table}
            onChange={(e) => setTable(e.target.value)}
            className="border p-2 rounded"
          >
            <option value="movies1">Movies 1</option>
            <option value="movies2">Movies 2</option>
            <option value="movies3">Movies 3</option>
            <option value="movies4">Movies 4</option>
          </select>
        </div>

        {/* Form */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2 mb-4">
          {[
            "title",
            "video",
            "outimage",
            "certificate",
            "genre1",
            "genre2",
            "genre3",
            "season",
            "quality",
          ].map((field) => (
            <input
              key={field}
              className="border p-2 rounded w-full"
              placeholder={field}
              value={(form as any)[field] || ""}
              onChange={(e) => setForm({ ...form, [field]: e.target.value })}
            />
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-2 mb-4">
          <button
            onClick={() => saveMutation.mutate()}
            disabled={saveMutation.isPending}
            className="bg-green-500 text-white px-4 py-2 rounded cursor-pointer w-full sm:w-auto"
          >
            {editingId ? "Update Movie" : "Add Movie"}
          </button>
          {editingId && (
            <button
              onClick={() => {
                setEditingId(null);
                setForm({});
              }}
              className="bg-gray-400 text-white px-4 py-2 rounded cursor-pointer w-full sm:w-auto"
            >
              Cancel
            </button>
          )}
        </div>

        {/* Table */}
        {isLoading ? (
          <p>Loading movies...</p>
        ) : (
          <div className="overflow-x-auto mt-6">
            <table className="min-w-full bg-white rounded shadow">
              <thead>
                <tr className="bg-gray-200">
                  <th className="p-2">Title</th>
                  <th className="p-2">Video</th>
                  <th className="p-2">Image</th>
                  <th className="p-2">Certificate</th>
                  <th className="p-2">Genres</th>
                  <th className="p-2">Season</th>
                  <th className="p-2">Quality</th>
                  <th className="p-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {movies.map((m: Movie) => (
                  <tr key={m.id} className="border-t">
                    <td className="p-2">{m.title}</td>
                    <td className="p-2">
                      <a href={m.video} className="text-blue-500" target="_blank">
                        Watch
                      </a>
                    </td>
                    <td className="p-2">
                      <img src={m.outimage} alt={m.title} className="w-16 h-16 object-cover" />
                    </td>
                    <td className="p-2">{m.certificate}</td>
                    <td className="p-2">
                      {m.genre1} {m.genre2} {m.genre3}
                    </td>
                    <td className="p-2">{m.season}</td>
                    <td className="p-2">{m.quality}</td>
                    <td className="p-2 space-x-2 space-y-2">
                      <button
                        onClick={() => startEdit(m)}
                        className="bg-blue-500 w-full xl:w-auto text-white px-2 py-1 rounded cursor-pointer"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => deleteMutation.mutate(m.id)}
                        className="bg-red-500 text-white px-2 py-1 rounded cursor-pointer"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    );
  }

