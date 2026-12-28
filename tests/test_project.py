"""Regression checks. Run from project root with python -m unittest discover -s tests."""
import copy
import json
import runpy
import tempfile
import unittest
from pathlib import Path

root=Path(__file__).resolve().parents[1]
skill=root/'.agents/skills/teach-mlso'
api=runpy.run_path(str(skill/'scripts/lessons.py'))
load=api['load']
build=api['build']
material=load(root/'examples/labs.json')
scenes=api['read'](root/'examples/labs.js')

class ProjectChecks(unittest.TestCase):
    def test_reference_integrity(self):
        self.assertEqual(api['audit'](),(136,40))
        self.assertEqual(len(api['FILES']),23)
        self.assertEqual(len({q['paper'] for q in api['EXAMS'].values()}),6)
        self.assertEqual([len(api['outline'](n)['exercises']) for n in ('CS1','cs02')],[11,14])
        self.assertEqual(sum(api['FILES'][u['pages']]['pages'] for u in api['UNITS'].values() if 'pages' in u),282)
    def test_map_up_to_date(self):
        generate=runpy.run_path(str(root/'tools/course_map.py'))['render']
        self.assertEqual(generate(),(root/'course/COURSE_MAP.md').read_text(encoding='utf-8'))
    def test_home_up_to_date(self):
        home=runpy.run_path(str(root/'tools/home.py'))['render']()
        self.assertEqual(home,(root/'index.html').read_text(encoding='utf-8'))
        self.assertEqual(home.count('<details id="cs'),16)
        self.assertIn('href="lessons/MLSO_Coffee_Labs.html"',home)
    def test_demo_is_reproducible(self):
        expected=(root/'lessons/MLSO_Coffee_Labs.html').read_bytes()
        self.assertEqual(build(material,scenes).encode('utf-8'),expected)
    def test_incomplete_session_fails(self):
        with self.assertRaisesRegex(ValueError,"Unmapped slides"):
            build(material,scenes,'CS1')
        with self.assertRaisesRegex(ValueError,"No verified deck"):
            build(material,scenes,'CS9')
    def test_question_and_practice_coverage(self):
        # Synthetic data for the coverage check only. Real lessons must teach each item.
        p=api['outline']('CS2')
        doc=copy.deepcopy(material)
        covered=doc['tracks'][0]['steps'][0]['covers']=dict(slides=list(range(1,30)))
        with self.assertRaisesRegex(ValueError,'Unmapped practice'):
            api['coverage'](doc,'CS2')
        covered['practice']=[x['id'] for x in p['exercises']]
        with self.assertRaisesRegex(ValueError,'Unmapped papers'):
            api['coverage'](doc,'CS2')
        covered['papers']=list(p['papers'])
        self.assertEqual(len(api['coverage'](doc,'CS2')['slides']),29)
    def test_unsafe_lesson_fails(self):
        with self.assertRaisesRegex(ValueError,"Remove external"):
            build(material,scenes+"\nfetch('untrusted');")
        with self.assertRaisesRegex(ValueError,"Remove external"):
            build(material,scenes+'\n// https:'+'//example.invalid/read')
    def test_filters_private_index(self):
        keys=[*api['FILES']]
        test={k:dict(file=api['FILES'][k]['file'],url='https:'+'//docs.google.com/file/d/example') for k in keys}
        with tempfile.TemporaryDirectory() as tmp:
            path=Path(tmp)/'source.html'
            path.write_text('<script type="application/json" id="source-list">'+json.dumps(test)+'</script>',encoding='utf8')
            selected=api['selected_links'](path,['cs1','cs02'])
            self.assertEqual(set(selected),{'cs01.pdf','cs01.pptx','cs02.pdf','cs02.pptx','nums.pdf','scope.txt','dec.pdf','march.pdf','may.pdf','june.pdf'})
    def test_gap_in_feedback_fails(self):
        doc=copy.deepcopy(material)
        doc['tracks'][0]['steps'][0]['quiz']['why'].pop()
        with self.assertRaisesRegex(ValueError,'Incomplete feedback'):
            build(doc,scenes)
    def test_missing_illustration_fails(self):
        with self.assertRaisesRegex(ValueError,'Missing scene'):
            build(material,scenes.replace('scenes.bills=','scenes.other='))
    def test_calculations(self):
        self.assertEqual((100+3*40)/4,55)
        self.assertEqual((2*6+6*(-2))/8,0)
        self.assertAlmostEqual(18*(.18+.82/64),3.470625)
        self.assertEqual(round(1/(.18+.82/64),2),5.19)
        self.assertAlmostEqual(18*(.18+.82/64)*64,222.12)
        self.assertEqual(round(1/.18,2),5.56)
        self.assertEqual(min(range(1,257),key=lambda n:15+285/n+2*(n-1)),12)

if __name__=='__main__':
    unittest.main()

