import unittest

from app import RSVPReadingApp, split_rsvp_word


class RSVPTests(unittest.TestCase):
    def test_end_of_playback(self):
        self.assertEqual(RSVPReadingApp.next_rsvp_word_index(0, 3), 1)
        self.assertEqual(RSVPReadingApp.next_rsvp_word_index(1, 3), 2)
        self.assertIsNone(RSVPReadingApp.next_rsvp_word_index(2, 3))
        self.assertIsNone(RSVPReadingApp.next_rsvp_word_index(0, 1))
        self.assertIsNone(RSVPReadingApp.next_rsvp_word_index(0, 0))

    def test_middle_unchanged(self):
        self.assertEqual(RSVPReadingApp.get_rsvp_pivot_index("Test"), 1)
        self.assertEqual(RSVPReadingApp.get_rsvp_pivot_index("1234", True), 1)

    def test_orp_boundaries(self):
        for length, expected in [(1, 0), (3, 0), (4, 1), (5, 1), (6, 2), (9, 2), (10, 3), (30, 3)]:
            with self.subTest(length=length):
                self.assertEqual(RSVPReadingApp.get_rsvp_pivot_index("a" * length, True), expected)
        self.assertEqual(RSVPReadingApp.get_rsvp_pivot_index("„Äpfel!“", True), 2)

    def test_english_example(self):
        word = "neuropsychopharmacological"
        self.assertEqual(len(word), 26)
        self.assertEqual(split_rsvp_word(word, 12, "en_US"), ("neuropsychophar-", "macological"))

    def test_hyphenation(self):
        word = "Geschwindigkeitsbegrenzung"
        parts = split_rsvp_word(word, 12, "de_DE")
        self.assertEqual(len(parts), 2)
        self.assertTrue(parts[0].endswith("-"))
        self.assertEqual(parts[0][:-1] + parts[1], word)
        self.assertEqual(split_rsvp_word(word, 30, "de_DE"), (word,))
        self.assertEqual(split_rsvp_word("abc123def", 4, "de_DE"), ("abc123def",))
        self.assertEqual(split_rsvp_word("„" + word + "!“", 12, "de_DE"),
                         ("„" + parts[0], parts[1] + "!“"))


if __name__ == "__main__":
    unittest.main()
