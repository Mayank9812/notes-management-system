const router =
  require("express").Router();

const Note =
  require("../models/Note");

const auth =
  require("../middleware/auth");

router.post(
  "/",
  auth,
  async (req, res) => {

    try {

      const note =
        await Note.create({
          ...req.body,
          userId: req.user.id,
        });

      res.status(201).json(note);

    } catch (err) {

      res.status(500).json(err);
    }
  }
);

router.get(
  "/",
  auth,
  async (req, res) => {

    try {

      const page =
        parseInt(req.query.page) || 1;

      const limit = 5;

      const search =
        req.query.search || "";

      const category =
        req.query.category || "";

      const query = {
        userId: req.user.id,
      };

      if (search) {

        query.title = {
          $regex: search,
          $options: "i",
        };
      }

      if (category) {

        query.category = category;
      }

      const total =
        await Note.countDocuments(query);

      const notes =
        await Note.find(query)
          .skip((page - 1) * limit)
          .limit(limit)
          .sort({ createdAt: -1 });

      res.json({
        notes,
        currentPage: page,
        totalPages: Math.ceil(
          total / limit
        ),
      });

    } catch (err) {

      res.status(500).json(err);
    }
  }
);

router.put(
  "/:id",
  auth,
  async (req, res) => {

    try {

      const updated =
        await Note.findByIdAndUpdate(
          req.params.id,
          req.body,
          { new: true }
        );

      res.json(updated);

    } catch (err) {

      res.status(500).json(err);
    }
  }
);

router.delete(
  "/:id",
  auth,
  async (req, res) => {

    try {

      await Note.findByIdAndDelete(
        req.params.id
      );

      res.json({
        message: "Deleted",
      });

    } catch (err) {

      res.status(500).json(err);
    }
  }
);

module.exports = router;