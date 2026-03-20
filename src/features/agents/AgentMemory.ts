
import { supabase } from '../../lib/supabase';

export interface MemoryEntry {
    id: string;
    content: string;
    metadata: any;
    created_at: string;
}

export class AgentMemory {
    private static instance: AgentMemory;
    private hasConnection: boolean = false;

    private constructor() {
        this.checkConnection();
    }

    public static getInstance(): AgentMemory {
        if (!AgentMemory.instance) {
            AgentMemory.instance = new AgentMemory();
        }
        return AgentMemory.instance;
    }

    private async checkConnection() {
        if (!supabase) return;
        // Simple connectivity check
        this.hasConnection = !!supabase;
    }

    /**
     * Stores a thought or code snippet in the vector database
     */
    public async remember(content: string, type: 'code' | 'thought' | 'calibration'): Promise<boolean> {
        if (!this.hasConnection || !supabase) {
            console.warn('[Memory] Offline - Storing in volatile session');
            return false;
        }

        try {
            // Check if 'documents' table exists, if not, we gracefully fail/mock
            const { error } = await supabase.from('documents').insert({
                content,
                metadata: { type, source: 'antigravity-agent' }
            });

            if (error) throw error;
            return true;
        } catch (e) {
            console.warn('[Memory] Write Failed', e);
            return false;
        }
    }

    /**
     * Recalls relevant memories based on similarity (Mocked vector search if pgvector not active)
     */
    public async recall(query: string): Promise<MemoryEntry[]> {
        if (!this.hasConnection || !supabase) return [];

        try {
            // Ideally: await supabase.rpc('match_documents', { query_embedding: ... })
            // For now, we do a simple text search as fallback if vector function is missing
            const { data, error } = await supabase
                .from('documents')
                .select('*')
                .textSearch('content', query)
                .limit(5);

            if (error) return [];
            return data as MemoryEntry[];
        } catch (e) {
            return [];
        }
    }
}
