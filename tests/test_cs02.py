"""Regression tests for the full-session player and authoring checks."""
import copy
import json
import runpy
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SKILL = ROOT / ".agents/skills/teach-mlso"
api = runpy.run_path(str(SKILL / "scripts/lessons.py"))
source = ROOT / "lessons/CS02"
lesson = api["load"](source.with_suffix(".json"))
scenes = api["read"](source.with_suffix(".js"))
steps = [s for t in lesson["tracks"] for s in t["steps"]]
by_name = {s["scene"]: s for s in steps}


class SessionChecks(unittest.TestCase):
    def test_build_matches_download(self):
        self.assertEqual(api["build"](lesson, scenes, "CS2").encode(),
                         source.with_suffix(".html").read_bytes())
        mapped = api["coverage"](lesson, "CS2")
        self.assertEqual(api["load"](source.with_suffix(".coverage.json")), json.loads(json.dumps(mapped)))
        self.assertEqual([len(mapped[k]) for k in ("slides", "practice", "papers",
                        "optional_paper_connections","equations")], [29, 14, 6, 4, 42])
        self.assertEqual(len(steps), 41)
        self.assertEqual(sum(bool(s.get("exercise")) for s in steps),18)
        self.assertEqual(len(set(by_name)),len(steps))

    def test_course_links_and_terms(self):
        self.assertIn('href="lessons/CS02.html"', api['read'](ROOT/'index.html'))
        render=runpy.run_path(str(ROOT/'tools/glossary.py'))['render']
        self.assertEqual(render('CS02'),api['read'](ROOT/'course/CS02_Glossary.md'))
        for step in steps:
            self.assertTrue(set(step['terms']) <= lesson['glossary'].keys())
            self.assertTrue(step['facts'] and step['route'] and step['slow'])

    def test_guards(self):
        for field,msg in [('route','main steps'),('slow','slower explanation'),('facts','setup bullets'),
                          ('terms','glossary term')]:
            with self.subTest(field=field):
                broken=copy.deepcopy(lesson)
                broken['tracks'][0]['steps'][0].pop(field)
                with self.assertRaisesRegex(ValueError,msg):
                    api['build'](broken,scenes,'CS2')

    def test_story_chain(self):
        report = api["coverage"](lesson, "CS2")["story"]
        self.assertEqual(len(report["chapters"]), 9)
        mapped = [row for chapter in report["chapters"] for row in chapter["steps"]]
        self.assertEqual([x["scene"] for x in mapped], list(by_name))
        prior = set()
        for i, step in enumerate(steps):
            story = step["story"]
            self.assertEqual(story["nextScene"], steps[i+1]["scene"] if i+1<len(steps) else "")
            self.assertEqual(mapped[i]["question"], story["hook"])
            if "link" in story:
                self.assertIn(story["link"], prior)
            prior.add(step["scene"])
        for key, value, msg in [("nextScene","bell","Broken transition"),
                                ("move","","Missing story detail"),
                                ("link","lunch","Recall an earlier step")]:
            broken = copy.deepcopy(lesson)
            broken["tracks"][0]["steps"][0]["story"][key] = value
            with self.assertRaisesRegex(ValueError,msg):
                api["build"](broken,scenes,"CS2")

    def test_team_comparison(self):
        rows = [line for name,line in by_name['lunch']['route']]
        for n in (4,5):
            extra=n-1
            lesson_time=2*extra
            share=24/n
            self.assertIn(f'{n} − 1 = {extra} helpers',rows)
            self.assertIn(f'{extra} × 2 = {lesson_time} min',rows)
            self.assertIn(f'24 ÷ {n} = {share:g} min',rows)
            self.assertIn(f'{lesson_time} + {share:g} = {lesson_time+share:g} min',rows)
        self.assertAlmostEqual(((2*4 + 24/5) - (2*3 + 24/4))*60,48)
        self.assertAlmostEqual(((2 + 24/4) - (2 + 24/5))*60,72)

    def test_new_numerical_targets(self):
        targets=[s['exercise']['target'] for s in steps if s.get('exercise')]
        self.assertEqual(targets,[10,1+2*(20/4),5,1000/8,32/8-1+3,max(5+2,3),
                                 140/100,max(20/4,8),80*.005,8*3+16,2+4,60/5+8,
                                 3**3,7**3,8/.25,12*3,50+4096*2/1000,8*5*16])


if __name__=="__main__":
    unittest.main()

