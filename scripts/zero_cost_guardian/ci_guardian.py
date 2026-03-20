import subprocess
import os
import sys

class CIGuardian:
    def __init__(self):
        self.project_dir = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
        
    def run_check(self, name, command):
        print(f"🔍 Running {name}...")
        try:
            result = subprocess.run(command, shell=True, cwd=self.project_dir, capture_output=True, text=True)
            if result.returncode == 0:
                print(f"✅ {name} Passed.")
                return True
            else:
                print(f"❌ {name} Failed.")
                print(result.stdout)
                print(result.stderr)
                return False
        except Exception as e:
            print(f"⚠️ Error running {name}: {e}")
            return False

    def execute_swarm(self):
        print("🛡️ Zero-Cost CI Guardian Active")
        checks = [
            ("Dependency Audit", "npm list --depth=0"),
            ("TypeScript Build", "npm run build")
        ]
        
        all_passed = True
        for name, cmd in checks:
            if not self.run_check(name, cmd):
                all_passed = False
                break
                
        if all_passed:
            print("🚀 ALL SYSTEMS NOMINAL. Safe to push or deploy.")
        else:
            print("🛑 SHUTDOWN. Critical failures detected.")
            sys.exit(1)

if __name__ == "__main__":
    guardian = CIGuardian()
    guardian.execute_swarm()
