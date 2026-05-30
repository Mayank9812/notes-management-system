import axios from "axios";

import {
  useEffect,
  useState,
} from "react";

import { useNavigate } from "react-router-dom";

export default function Dashboard() {

  const navigate =
    useNavigate();

  const token =
    localStorage.getItem("token");

  const API =
    "http://localhost:5000/api/notes";

  const [notes, setNotes] =
    useState([]);

  const [title, setTitle] =
    useState("");

  const [content, setContent] =
    useState("");

  const [category, setCategory] =
    useState("Personal");

  const [search, setSearch] =
    useState("");

  const [filter, setFilter] =
    useState("");

  const [page, setPage] =
    useState(1);

  const [totalPages, setTotalPages] =
    useState(1);

  const [editId, setEditId] =
    useState(null);

  const [loading, setLoading] =
    useState(false);

  const fetchNotes =
    async () => {

      try {

        setLoading(true);

        const res =
          await axios.get(
            `${API}?page=${page}&search=${search}&category=${filter}`,
            {
              headers: {
                authorization:
                  token,
              },
            }
          );

        setNotes(
          res.data.notes
        );

        setTotalPages(
          res.data.totalPages
        );

      } catch (err) {

        console.log(err);

      } finally {

        setLoading(false);
      }
    };

  useEffect(() => {

    if (!token) {
      navigate("/");
      return;
    }

    fetchNotes();

  }, [page, search, filter]);

  const addNote =
    async () => {

      if (
        !title ||
        !content
      ) {
        return alert(
          "Please fill all fields"
        );
      }

      try {

        if (editId) {

          await axios.put(
            `${API}/${editId}`,
            {
              title,
              content,
              category,
            },
            {
              headers: {
                authorization:
                  token,
              },
            }
          );

          setEditId(null);

        } else {

          await axios.post(
            API,
            {
              title,
              content,
              category,
            },
            {
              headers: {
                authorization:
                  token,
              },
            }
          );
        }

        setTitle("");
        setContent("");
        setCategory(
          "Personal"
        );

        fetchNotes();

      } catch (err) {

        console.log(err);
      }
    };

  const deleteNote =
    async (id) => {

      try {

        await axios.delete(
          `${API}/${id}`,
          {
            headers: {
              authorization:
                token,
            },
          }
        );

        fetchNotes();

      } catch (err) {

        console.log(err);
      }
    };

  const editNote = (
    note
  ) => {

    setEditId(
      note._id
    );

    setTitle(
      note.title
    );

    setContent(
      note.content
    );

    setCategory(
      note.category
    );

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const logout = () => {

    localStorage.removeItem(
      "token"
    );

    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Navbar */}

      <div className="bg-white shadow">

        <div className="max-w-6xl mx-auto px-5 py-4 flex justify-between items-center">

          <h1 className="text-3xl font-bold text-blue-600">
            Notes App
          </h1>

          <button
            onClick={logout}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
          >
            Logout
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-5">

        {/* Add Note */}

        <div className="bg-white p-5 rounded-xl shadow mb-6">

          <h2 className="text-xl font-semibold mb-4">

            {
              editId
                ? "Update Note"
                : "Add Note"
            }

          </h2>

          <div className="grid md:grid-cols-4 gap-4">

            <input
              type="text"
              placeholder="Title"
              value={title}
              onChange={(e) =>
                setTitle(
                  e.target.value
                )
              }
              className="border p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-400"
            />

            <input
              type="text"
              placeholder="Content"
              value={content}
              onChange={(e) =>
                setContent(
                  e.target.value
                )
              }
              className="border p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-400"
            />

            <select
              value={category}
              onChange={(e) =>
                setCategory(
                  e.target.value
                )
              }
              className="border p-3 rounded-lg outline-none"
            >
              <option>
                Personal
              </option>

              <option>
                Work
              </option>

              <option>
                Study
              </option>

              <option>
                Important
              </option>
            </select>

            <button
              onClick={addNote}
              className="bg-blue-500 hover:bg-blue-600 text-white rounded-lg"
            >
              {
                editId
                  ? "Update"
                  : "Add Note"
              }
            </button>
          </div>
        </div>

        {/* Search */}

        <div className="grid md:grid-cols-2 gap-4 mb-6">

          <input
            type="text"
            placeholder="Search Notes..."
            value={search}
            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
            className="border p-3 rounded-lg bg-white"
          />

          <select
            value={filter}
            onChange={(e) =>
              setFilter(
                e.target.value
              )
            }
            className="border p-3 rounded-lg bg-white"
          >
            <option value="">
              All Categories
            </option>

            <option value="Personal">
              Personal
            </option>

            <option value="Work">
              Work
            </option>

            <option value="Study">
              Study
            </option>

            <option value="Important">
              Important
            </option>
          </select>
        </div>

        {/* Notes */}

        {
          loading ? (

            <div className="text-center text-xl font-semibold">
              Loading...
            </div>

          ) : notes.length === 0 ? (

            <div className="text-center text-gray-500 text-lg">
              No Notes Found
            </div>

          ) : (

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">

              {
                notes.map((note) => (

                  <div
                    key={note._id}
                    className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition"
                  >

                    <div className="flex justify-between items-start">

                      <h2 className="text-xl font-bold">
                        {note.title}
                      </h2>

                      <span className="bg-yellow-200 text-sm px-2 py-1 rounded">
                        {note.category}
                      </span>
                    </div>

                    <p className="text-gray-600 mt-3">
                      {note.content}
                    </p>

                    <div className="flex gap-3 mt-5">

                      <button
                        onClick={() =>
                          editNote(
                            note
                          )
                        }
                        className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-2 rounded"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() =>
                          deleteNote(
                            note._id
                          )
                        }
                        className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 rounded"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))
              }
            </div>
          )
        }

        {/* Pagination */}

        {
          totalPages > 1 && (

            <div className="flex justify-center items-center gap-4 mt-8">

              <button
                disabled={page === 1}
                onClick={() =>
                  setPage(
                    page - 1
                  )
                }
                className="bg-gray-300 px-4 py-2 rounded disabled:opacity-50"
              >
                Prev
              </button>

              <span className="font-bold">
                {page} / {totalPages}
              </span>

              <button
                disabled={
                  page ===
                  totalPages
                }
                onClick={() =>
                  setPage(
                    page + 1
                  )
                }
                className="bg-blue-500 text-white px-4 py-2 rounded disabled:opacity-50"
              >
                Next
              </button>
            </div>
          )
        }
      </div>
    </div>
  );
}